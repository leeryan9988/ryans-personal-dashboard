// Muse 服务端导入：同步文章不再依赖云浏览器登录态。
// 调用方带 x-muse-import-secret 头（与函数密钥 MUSE_IMPORT_SECRET 一致），
// 本函数用 service role 写入 benchmark_article_collections。
// 安全边界：只允许时事新闻/洞见分组、position 1-999、单次最多 10 篇；
// 更新已有文章时绝不改 usage_status（状态按钮只有用户能点），新文章一律 unused。
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-muse-import-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const secret = Deno.env.get('MUSE_IMPORT_SECRET');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const ownerId = Deno.env.get('ALLOWED_USER_ID');
  if (!secret || !supabaseUrl || !serviceRoleKey || !ownerId) {
    return json({ error: 'Server is not configured' }, 500);
  }
  const provided = request.headers.get('x-muse-import-secret') ?? '';
  if (!timingSafeEqual(provided, secret)) return json({ error: 'Unauthorized' }, 401);

  let rows: unknown;
  try {
    rows = (await request.json())?.rows;
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }
  if (!Array.isArray(rows) || rows.length === 0 || rows.length > 10) {
    return json({ error: 'rows must be an array of 1-10 items' }, 400);
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const results: Record<string, unknown>[] = [];
  for (const raw of rows) {
    const row = raw as Record<string, unknown>;
    const group = String(row.group_name ?? '');
    const position = Number(row.position);
    const title = String(row.title ?? '');
    if (!/^(时事新闻|洞见)·/.test(group) || !Number.isInteger(position) || position < 1 || position > 999 || !title) {
      results.push({ position, ok: false, error: 'invalid row' });
      continue;
    }
    const fields = {
      group_name: group,
      position,
      title,
      original_title: String(row.original_title ?? title),
      markdown: String(row.markdown ?? ''),
      html: String(row.html ?? ''),
    };
    const { data: existing, error: lookupError } = await admin
      .from('benchmark_article_collections')
      .select('id, usage_status')
      .eq('user_id', ownerId)
      .eq('group_name', group)
      .eq('position', position)
      .maybeSingle();
    if (lookupError) {
      results.push({ position, ok: false, error: lookupError.message });
      continue;
    }
    if (existing) {
      // 只更新内容，不碰 usage_status。
      const { error } = await admin
        .from('benchmark_article_collections')
        .update(fields)
        .eq('id', existing.id);
      results.push({ position, title, ok: !error, action: 'updated', usage_status: existing.usage_status, error: error?.message ?? null });
    } else {
      const { error } = await admin
        .from('benchmark_article_collections')
        .insert({ ...fields, user_id: ownerId, usage_status: 'unused' });
      results.push({ position, title, ok: !error, action: 'inserted', usage_status: 'unused', error: error?.message ?? null });
    }
  }
  return json({ ok: results.every((r) => r.ok), results });
});
