-- 给登录用户开通「只能更新自己文章内容」的权限
-- 在 Supabase 后台 SQL Editor 里整段运行，或让 Codex 运行

grant update (title, original_title, markdown, html)
  on public.benchmark_article_collections to authenticated;

drop policy if exists benchmark_article_collections_owner_update
  on public.benchmark_article_collections;

create policy benchmark_article_collections_owner_update
  on public.benchmark_article_collections
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

notify pgrst, 'reload schema';
