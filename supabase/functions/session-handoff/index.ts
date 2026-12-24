import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}

// 跨设备登录交接：手机已通过邮箱链接验证后调用本函数，
// 为电脑单独签发一份一次性登录凭证（token_hash），
// 电脑用它建立自己的独立 session，不再与手机共享 refresh token。
Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return json({ error: 'Server is not configured' }, 500);
  }

  const authorization = request.headers.get('Authorization') ?? '';
  const accessToken = authorization.replace(/^Bearer\s+/i, '').trim();
  if (!accessToken) return json({ error: 'Unauthorized' }, 401);

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await userClient.auth.getUser(accessToken);
  const user = userData?.user;
  if (userError || !user) return json({ error: 'Unauthorized' }, 401);

  const allowedUserId = Deno.env.get('ALLOWED_USER_ID');
  if (allowedUserId && user.id !== allowedUserId) {
    return json({ error: 'Forbidden' }, 403);
  }
  if (!user.email) return json({ error: 'User has no email' }, 400);

  let handoffId: unknown;
  try {
    const body = await request.json();
    handoffId = body?.handoff_id;
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }
  if (typeof handoffId !== 'string' || !uuidPattern.test(handoffId)) {
    return json({ error: 'Invalid handoff_id' }, 400);
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: handoff, error: lookupError } = await admin
    .from('session_handoffs')
    .select('id, encrypted_session, expires_at, approved_at')
    .eq('id', handoffId)
    .maybeSingle();
  if (lookupError) return json({ error: 'Failed to load handoff' }, 500);
  if (!handoff) return json({ error: 'Handoff not found' }, 404);
  if (new Date(handoff.expires_at).getTime() <= Date.now()) {
    return json({ error: 'Handoff expired' }, 410);
  }
  if (handoff.encrypted_session) {
    // 幂等：凭证已发布，重复调用直接成功，不再误报签发失败。
    return json({ ok: true, already_published: true });
  }
  // approved_at 已置但 encrypted_session 为空 = 上次签发后未送达，
  // 允许同一已认证用户重新签发（新 magic link 会使未送达的旧凭证失效）。
  const now = new Date().toISOString();
  const { data: claimed, error: claimError } = await admin
    .from('session_handoffs')
    .update({ approved_at: now })
    .eq('id', handoffId)
    .is('encrypted_session', null)
    .gt('expires_at', now)
    .select('id')
    .maybeSingle();
  if (claimError) return json({ error: 'Failed to claim handoff' }, 500);
  if (!claimed) return json({ error: 'Handoff already used' }, 409);

  const { data: linkData, error: linkError } = await admin.auth.admin.generateLink({
    type: 'magiclink',
    email: user.email,
  });
  const tokenHash = linkData?.properties?.hashed_token;
  if (linkError || !tokenHash) {
    // 签发失败则释放认领，前端可回退旧逻辑或重试。
    await admin
      .from('session_handoffs')
      .update({ approved_at: null })
      .eq('id', handoffId)
      .is('encrypted_session', null);
    return json({ error: 'Failed to create login credential' }, 500);
  }

  return json({ token_hash: tokenHash });
});
