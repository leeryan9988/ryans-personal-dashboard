-- 允许看板登录用户把文章导入「洞见」文章库（只能写自己的文章）
-- 在 Supabase 后台 SQL Editor 里粘贴运行一次即可

grant insert (id, user_id, group_name, position, title, original_title, markdown, html, created_at)
  on public.benchmark_article_collections to authenticated;

drop policy if exists benchmark_article_collections_owner_insert
  on public.benchmark_article_collections;

create policy benchmark_article_collections_owner_insert
  on public.benchmark_article_collections
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

notify pgrst, 'reload schema';
