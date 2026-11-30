-- Add usage metadata to the three WeChat libraries. Existing article rows are preserved.
create function public.wechat_article_usage_stamp()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.usage_status = 'used' then
    new.used_on := coalesce(new.used_on, (now() at time zone 'Asia/Shanghai')::date);
  else
    new.used_on := null;
  end if;
  new.usage_version := old.usage_version + 1;
  new.usage_updated_at := now();
  return new;
end;
$$;

do $migration$
declare
  table_name text;
begin
  foreach table_name in array array['wechat_article_collections', 'wechat_articles', 'wechat_topic_samples']
  loop
    execute format($ddl$
      alter table public.%I
        add column usage_status text not null default 'unused',
        add column used_on date,
        add column publish_account text not null default '',
        add column publish_url text not null default '',
        add column usage_note text not null default '',
        add column usage_version integer not null default 0,
        add column usage_updated_at timestamptz,
        add constraint usage_status_valid check (usage_status in ('unused', 'pending', 'used')),
        add constraint usage_date_valid check ((usage_status = 'used') = (used_on is not null)),
        add constraint usage_account_length check (char_length(publish_account) <= 100),
        add constraint usage_note_length check (char_length(usage_note) <= 1000),
        add constraint usage_url_valid check (
          char_length(publish_url) <= 2000
          and (publish_url = '' or publish_url ~* '^https?://[^[:space:]]+$')
        )
    $ddl$, table_name);

    execute format($ddl$
      create trigger wechat_article_usage_stamp
      before update of usage_status, used_on, publish_account, publish_url, usage_note
      on public.%I for each row execute function public.wechat_article_usage_stamp()
    $ddl$, table_name);

  end loop;
end;
$migration$;

-- The collection table was read-only to clients. Keep body fields read-only.
create policy wechat_article_collections_owner_update_usage
on public.wechat_article_collections for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

-- Convert the two older tables' broad INSERT and UPDATE grants to column grants.
-- Preserve the same privileges on every previously existing column, while
-- keeping new version/timestamp fields and initial usage status server-managed.
revoke insert, update on public.wechat_articles from authenticated;
grant insert (id, user_id, article_date, title, markdown, html, created_at),
      update (id, user_id, article_date, title, markdown, html, created_at)
on public.wechat_articles to authenticated;

revoke insert, update on public.wechat_topic_samples from authenticated;
grant insert (id, user_id, topic_no, title, markdown, html, created_at),
      update (id, user_id, topic_no, title, markdown, html, created_at)
on public.wechat_topic_samples to authenticated;

grant update (usage_status, used_on, publish_account, publish_url, usage_note)
on public.wechat_article_collections, public.wechat_articles, public.wechat_topic_samples
to authenticated;

notify pgrst, 'reload schema';
