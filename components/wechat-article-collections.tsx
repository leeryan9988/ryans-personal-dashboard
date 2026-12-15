'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Loader2, RotateCcw, Search } from 'lucide-react';
import { getSupabase } from '@/lib/supabase';

type UsageStatus = 'unused' | 'pending' | 'used';
type Usage = { usage_status: UsageStatus; used_on: string | null; publish_account: string; publish_url: string; usage_note: string; usage_version: number; usage_updated_at: string | null };
type CollectionTable = 'wechat_article_collections' | 'benchmark_article_collections';
type ArticleTable = CollectionTable | 'wechat_articles' | 'wechat_topic_samples';
type ArticleSummary = { id: string; title: string; created_at: string } & Usage;
type CollectionSummary = ArticleSummary & { group_name: string; position: number; original_title?: string };
type WeeklySummary = ArticleSummary & { article_date: string };
type TopicSummary = ArticleSummary & { topic_no: number };
type Entry = CollectionSummary & {
  source: ArticleTable;
  key: string;
  article_date?: string;
  category?: string;
};
type ArticleGroup = { key: string; name: string; label: string; articles: Entry[] };
type UsageDraft = Pick<Usage, 'usage_status' | 'used_on' | 'publish_account' | 'publish_url' | 'usage_note'>;
type Content = { id: string; html: string; markdown: string };
type Filter = UsageStatus | 'all';
const usageColumns = 'usage_status,used_on,publish_account,publish_url,usage_note,usage_version,usage_updated_at';
const statusLabels: Record<UsageStatus, string> = { unused: '未使用', pending: '待发布', used: '已使用' };
const statusColors: Record<UsageStatus, string> = { unused: 'border-slate-500/50 bg-slate-800 text-slate-200', pending: 'border-amber-500/50 bg-amber-950 text-amber-200', used: 'border-emerald-500/50 bg-emerald-950 text-emerald-200' };
function beijingToday() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
function draftOf(entry: Entry): UsageDraft { return { usage_status: entry.usage_status, used_on: entry.used_on, publish_account: entry.publish_account, publish_url: entry.publish_url, usage_note: entry.usage_note }; }
function tally(items: Entry[]) { return items.reduce((counts, entry) => { counts[entry.usage_status]++; return counts; }, { unused: 0, pending: 0, used: 0 }); }

const topicNames = [
  '夫妻相处', '中年婚姻危机', '晚年爱情与再婚', '父母与成年子女', '父亲的情感', '母亲与女儿',
  '父亲与儿子', '婆媳与岳婿', '兄弟姐妹', '祖孙关系', '带娃与家庭分工', '孩子成长',
  '金钱与亲情', '疾病与照顾', '丧失与告别', '友情与同学情', '邻里与熟人社会',
  '退休与自我价值', '独居与自由', '家庭秘密与反转', '家庭喜事与仪式', '重新选择人生',
];

function articleKey(source: ArticleTable, id: string) {
  return `${source}:${id}`;
}

function weekOf(date: string) {
  const monday = new Date(`${date}T00:00:00Z`);
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  return `${monday.toISOString().slice(0, 10)} — ${sunday.toISOString().slice(0, 10)}`;
}

function searchable(value: string) {
  return value.trim().normalize('NFKC').toLocaleLowerCase();
}

const dongjianPrefix = '洞见·';

export function WechatArticleCollections({ userId, dongjian = false, table = 'wechat_article_collections', label = '情感文章', emptyMessage }: { userId: string | null; table?: CollectionTable; dongjian?: boolean; label?: string; emptyMessage?: string }) {
  const isBenchmark = table === 'benchmark_article_collections';
  const [entries, setEntries] = useState<Entry[]>([]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [searchCollapsed, setSearchCollapsed] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [contents, setContents] = useState<Record<string, Content>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, UsageDraft>>({});
  const [editing, setEditing] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<Filter>('unused');
  const [search, setSearch] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [listLoading, setListLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [lastChange, setLastChange] = useState<{ before: Entry; after: Entry } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const epoch = useRef(0);
  const pending = useRef(new Map<string, Promise<Content>>());
  const savingIds = useRef(new Set<string>());
  useEffect(() => { setFilter('unused'); setSearch(''); setSearchCollapsed({}); }, [userId, table, dongjian]);
  useEffect(() => {
    const current = ++epoch.current;
    setEntries([]); setContents({}); setSelected({}); setExpanded({}); setError(''); setLoading({}); setSaving({}); setDrafts({}); setEditing({}); setCopied(null); setNotice(''); setLastChange(null); pending.current.clear(); savingIds.current.clear();
    if (!userId) { setListLoading(false); return; }
    const client = getSupabase(); if (!client) { setListLoading(false); setError('云端连接暂不可用，请刷新重试。'); return; }
    setListLoading(true);

    void (async () => {
      try {
        const summaryColumns = `id,title,created_at,${usageColumns}`;
        const collection = client.from(table)
          .select(`${summaryColumns},group_name,position,original_title`)
          .eq('user_id', userId)
          .order('position');
        if (isBenchmark) {
          if (dongjian) collection.like('group_name', dongjianPrefix + '%');
          else collection.not('group_name', 'like', dongjianPrefix + '%');
        }
        const [collectionResult, weeklyResult, topicResult] = await Promise.all([
          collection,
          isBenchmark ? null : client.from('wechat_articles')
            .select(`${summaryColumns},article_date`)
            .eq('user_id', userId)
            .order('article_date', { ascending: false })
            .order('created_at', { ascending: false })
            .order('id'),
          isBenchmark ? null : client.from('wechat_topic_samples')
            .select(`${summaryColumns},topic_no`)
            .eq('user_id', userId)
            .order('topic_no'),
        ]);
        if (epoch.current !== current) return;
        if (collectionResult.error || weeklyResult?.error || topicResult?.error) {
          throw new Error('读取文章列表失败');
        }

        const grouped = (collectionResult.data ?? []) as unknown as CollectionSummary[];
        const weekly = (weeklyResult?.data ?? []) as unknown as WeeklySummary[];
        const topics = (topicResult?.data ?? []) as unknown as TopicSummary[];
        const weekPositions = new Map<string, number>();
        const weeklyEntries: Entry[] = weekly.map(article => {
          const groupName = weekOf(article.article_date);
          const position = (weekPositions.get(groupName) ?? 0) + 1;
          weekPositions.set(groupName, position);
          return { ...article, position, group_name: groupName, source: 'wechat_articles', key: articleKey('wechat_articles', article.id) };
        });
        setEntries([
          ...grouped.map(article => ({ ...article, source: table, key: articleKey(table, article.id) })),
          ...weeklyEntries,
          ...topics.map(article => ({
            ...article,
            group_name: `${topics.length} 个情感选题，每题 1 篇试稿`,
            position: article.topic_no,
            category: topicNames[article.topic_no - 1],
            source: 'wechat_topic_samples' as const,
            key: articleKey('wechat_topic_samples', article.id),
          })),
        ]);
      } catch { if (epoch.current === current) setError('文章分组暂时无法读取，请刷新重试。'); }
      finally { if (epoch.current === current) setListLoading(false); }
    })();
    return () => { epoch.current++; };
  }, [userId, table, isBenchmark, dongjian, refresh]);
  const groups = useMemo(() => {
    const byGroup = new Map<string, ArticleGroup>();
    let latestWeek: string | undefined;
    for (const entry of entries) {
      const key = `${entry.source}:${entry.group_name}`;
      const existing = byGroup.get(key);
      if (existing) {
        existing.articles.push(entry);
        continue;
      }

      let groupLabel = label;
      if (entry.source === 'wechat_articles') {
        latestWeek ??= key;
        groupLabel = key === latestWeek ? '最新一周' : '往期';
      }
      if (entry.source === 'wechat_topic_samples') groupLabel = '选题库';
      const name = dongjian ? entry.group_name.slice(dongjianPrefix.length) : entry.group_name;
      byGroup.set(key, { key, name, label: groupLabel, articles: [entry] });
    }

    const created = (items: Entry[]) => Math.min(...items.map(item => Date.parse(item.created_at)));
    const sourceOrder: Record<ArticleTable, number> = {
      wechat_article_collections: 0,
      benchmark_article_collections: 0,
      wechat_articles: 1,
      wechat_topic_samples: 2,
    };
    const grouped = [...byGroup.values()];
    for (const { articles } of grouped) articles.sort((a, b) => a.position - b.position);
    return grouped.sort((left, right) => {
      const leftSource = left.articles[0].source;
      const rightSource = right.articles[0].source;
      if (leftSource !== rightSource) return sourceOrder[leftSource] - sourceOrder[rightSource];
      if (leftSource === 'wechat_articles') return right.name.localeCompare(left.name);
      if (isBenchmark) {
        const rank = (name: string) => {
          const muse = /^Muse\s*正式版(\d+)号$/.exec(name);
          if (muse) return [0, -Number(muse[1])] as const;
          const formal = /^正式版(\d+)号$/.exec(name);
          if (formal) return [1, -Number(formal[1])] as const;
          return [2, 0] as const;
        };
        const [leftTier, leftOrder] = rank(left.name);
        const [rightTier, rightOrder] = rank(right.name);
        if (leftTier !== rightTier) return leftTier - rightTier;
        if (leftOrder !== rightOrder) return leftOrder - rightOrder;
      }
      return created(right.articles) - created(left.articles)
        || right.name.localeCompare(left.name, 'zh-CN', { numeric: true });
    });
  }, [entries, isBenchmark, dongjian, label]);

  const query = searchable(search);
  const counts = tally(entries);
  const visibleGroups = groups.map(group => ({
    ...group,
    visible: group.articles.filter(entry => (
      (filter === 'all' || entry.usage_status === filter)
      && (!query || searchable(entry.title).includes(query) || (
        !isBenchmark && searchable(entry.original_title ?? '').includes(query)
      ))
    )),
  })).filter(group => group.visible.length > 0);

  async function saveUsage(entry: Entry, draft: UsageDraft, undo = false) {
    if (!userId || savingIds.current.has(entry.key)) return;
    savingIds.current.add(entry.key); const current = epoch.current;
    setSaving(state => ({ ...state, [entry.key]: true })); setError(''); setNotice('');
    try {
      const client = getSupabase(); if (!client) throw new Error('云端连接暂不可用，请稍后重试。');
      const values = { ...draft, used_on: draft.usage_status === 'used' ? draft.used_on || beijingToday() : null, publish_account: draft.publish_account.trim(), publish_url: draft.publish_url.trim(), usage_note: draft.usage_note.trim() };
      if (values.publish_url) { let url: URL; try { url = new URL(values.publish_url); } catch { throw new Error('发布链接请填写完整的 http:// 或 https:// 地址。'); } if (!['http:', 'https:'].includes(url.protocol)) throw new Error('发布链接仅支持 http:// 或 https:// 地址。'); }
      const { data, error: issue } = await client.from(entry.source).update(values).eq('id', entry.id).eq('user_id', userId).eq('usage_version', entry.usage_version).select(usageColumns).maybeSingle();
      if (epoch.current !== current) return;
      if (issue) throw new Error('使用记录未能保存，请检查网络后重试。');
      if (!data) throw new Error('这篇文章的记录已在其他页面更新，请刷新列表后重试。');
      const after = { ...entry, ...data } as Entry;
      setEntries(state => state.map(item => item.key === entry.key ? { ...item, ...data } as Entry : item));
      setEditing(state => ({ ...state, [entry.key]: false })); setDrafts(state => ({ ...state, [entry.key]: draftOf(after) }));
      setLastChange(undo ? null : { before: entry, after });
      setNotice(undo ? '已撤销上一次修改。' : `已保存为「${statusLabels[after.usage_status]}」${after.usage_status === 'used' ? '，可在「已使用」中查阅。' : '。'}`);
    } catch (issue) { if (epoch.current === current) setError(issue instanceof Error ? issue.message : '使用记录未能保存，请重试。'); }
    finally { if (epoch.current === current) { savingIds.current.delete(entry.key); setSaving(state => ({ ...state, [entry.key]: false })); } }
  }
  function mark(entry: Entry, status: UsageStatus) { return saveUsage(entry, { ...draftOf(entry), usage_status: status, used_on: status === 'used' ? entry.used_on || beijingToday() : null }); }
  function edit(entry: Entry) { if (!editing[entry.key]) setDrafts(state => ({ ...state, [entry.key]: draftOf(entry) })); setEditing(state => ({ ...state, [entry.key]: !state[entry.key] })); }
  function changeDraft(entry: Entry, patch: Partial<UsageDraft>) { setDrafts(state => ({ ...state, [entry.key]: { ...(state[entry.key] ?? draftOf(entry)), ...patch } })); }
  function loadContent(entry: Entry): Promise<Content> {
    const id = entry.key;
    if (contents[id]) return Promise.resolve(contents[id]);
    const existing = pending.current.get(id); if (existing) return existing;
    const current = epoch.current;
    const operation = (async () => {
      const client = getSupabase(); if (!client || !userId) throw new Error('请先登录。');
      setLoading(state => ({ ...state, [id]: true }));
      const { data, error: issue } = await client.from(entry.source).select('id,html,markdown').eq('id', entry.id).eq('user_id', userId).single();
      if (epoch.current !== current) throw new Error('登录状态已变化，请重新打开文章。');
      if (issue || !data) throw new Error('文章暂时无法读取，请重试。');
      setContents(state => ({ ...state, [id]: data as Content })); return data as Content;
    })().finally(() => { if (epoch.current === current) { pending.current.delete(id); setLoading(state => ({ ...state, [id]: false })); } });
    pending.current.set(id, operation); return operation;
  }
  async function preview(entry: Entry) {
    const id = entry.key;
    if (selected[id]) { setSelected(state => ({ ...state, [id]: false })); return; }
    setSelected(state => ({ ...state, [id]: true })); setError('');
    try { await loadContent(entry); } catch (issue) { setError(issue instanceof Error ? issue.message : '读取失败，请重试。'); }
  }
  async function copy(entry: Entry) {
    setError(''); const current = epoch.current;
    try {
      const content = loadContent(entry);
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': content.then(a => new Blob([a.html], { type: 'text/html' })), 'text/plain': content.then(a => new Blob([a.markdown], { type: 'text/plain' })) })]);
      if (current === epoch.current) setCopied(entry.key);
    } catch { if (current === epoch.current) setError('复制失败，请先打开文章后重试，并允许 HTTPS 看板访问剪贴板。'); }
  }
  if (!userId) return null;
  const smallButton = 'inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs disabled:cursor-wait disabled:opacity-50';
  const field = 'w-full rounded-lg border border-slate-500 bg-[#0b1d40] px-3 py-2 text-sm text-white placeholder:text-slate-400';
  return <div className="space-y-3" aria-label={`${label}分组`}>
    <div className="space-y-4 rounded-2xl border border-cyan-800 bg-[#0b1d40] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-semibold text-white">文章使用管理</h3><p className="mt-1 text-xs leading-relaxed text-slate-300">按状态找文章，已使用的图文仍可随时查阅。</p></div><button type="button" disabled={listLoading || Object.values(saving).some(Boolean)} className={`${smallButton} border-slate-500 text-slate-200`} onClick={() => setRefresh(value => value + 1)}><RotateCcw className="size-3.5" />刷新列表</button></div>
      <div role="group" aria-label="按使用状态筛选" className="flex flex-wrap gap-2">{(['unused', 'pending', 'used', 'all'] as Filter[]).map(value => <button key={value} type="button" aria-pressed={filter === value} className={`${smallButton} ${filter === value ? 'border-cyan-400 bg-cyan-900 font-semibold text-white' : 'border-slate-600 text-slate-300 hover:bg-white/5'}`} onClick={() => setFilter(value)}>{value === 'all' ? '全部' : statusLabels[value]}<span className="tabular-nums">{value === 'all' ? entries.length : counts[value]}</span></button>)}</div>
      <label className="relative block"><Search className="pointer-events-none absolute left-3 top-3 size-4 text-slate-400" /><span className="sr-only">跨组搜索文章标题</span><input type="search" value={search} placeholder="搜索标题，查看这个选题是否用过" className={`${field} pl-10`} onChange={event => { setSearch(event.target.value); setSearchCollapsed({}); if (event.target.value.trim()) setFilter('all'); }} /></label>
    </div>
    {error && <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl bg-rose-100 p-3 text-sm text-rose-900"><span>{error}</span><button type="button" disabled={listLoading || Object.values(saving).some(Boolean)} className="font-semibold underline disabled:opacity-50" onClick={() => setRefresh(value => value + 1)}>刷新列表</button></div>}
    {notice && <div role="status" className="flex flex-wrap items-center gap-3 rounded-xl border border-emerald-700 bg-emerald-950 p-3 text-sm text-emerald-100"><span>{notice}</span>{lastChange && <button type="button" disabled={saving[lastChange.after.key]} className="font-semibold underline disabled:opacity-50" onClick={() => void saveUsage(lastChange.after, draftOf(lastChange.before), true)}>撤销上次修改</button>}<button type="button" className="ml-auto text-xs underline" onClick={() => { setFilter('used'); setSearch(''); }}>查看已使用</button></div>}
    {listLoading && <p role="status" className="flex items-center gap-2 p-4 text-sm text-slate-300"><Loader2 className="size-4 animate-spin" />正在读取文章…</p>}
    {!listLoading && !error && !entries.length && <p className="rounded-xl border border-white/15 p-5 text-sm text-slate-300">{emptyMessage || '暂时还没有文章。'}</p>}
    {!listLoading && entries.length > 0 && !visibleGroups.length && <p className="rounded-xl border border-white/15 p-5 text-sm text-slate-300">{query ? '没有找到匹配的标题，试试其他关键词或切换状态。' : `暂时没有${filter === 'all' ? '' : statusLabels[filter]}的文章，可切换其他状态查看。`}</p>}
    {visibleGroups.map(({ key, name, label: groupLabel, articles, visible }) => {
      const progress = tally(articles);
      const isExpanded = query ? !searchCollapsed[key] : (expanded[key] ?? groupLabel === '最新一周');
      return <div key={key} className="overflow-hidden rounded-2xl border border-cyan-700 bg-[#0b1d40]" data-article-group={name}>
        <button type="button" aria-expanded={isExpanded} className="flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-white/5" onClick={() => { if (query) setSearchCollapsed(state => ({ ...state, [key]: !state[key] })); else setExpanded(state => ({ ...state, [key]: !isExpanded })); }}>
          <span className="shrink-0 rounded-full bg-cyan-900 px-2.5 py-1 text-xs text-cyan-100">{groupLabel}</span><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-semibold text-white">{name}</span><span className="text-xs text-slate-300">{articles.length} 篇</span></span><span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs"><span className="text-slate-300">未使用 {progress.unused}</span><span className="text-amber-200">待发布 {progress.pending}</span><span className="text-emerald-200">已使用 {progress.used}</span></span></span><ChevronDown className={`shrink-0 size-4 text-slate-200 ${isExpanded ? 'rotate-180' : ''}`} />
        </button>
        <div className="h-1 bg-slate-800" aria-label={`已使用 ${progress.used} / ${articles.length} 篇`}><div className="h-full bg-emerald-500 transition-[width]" style={{ width: `${progress.used / articles.length * 100}%` }} /></div>
        {isExpanded && <ol className="space-y-2 border-t border-[#25426e] p-3">{visible.map(entry => {
          const draft = drafts[entry.key] ?? draftOf(entry);
          return <li key={entry.key} data-article-id={entry.id} className="rounded-xl border border-[#1f416e] bg-[#11274d] p-3 sm:p-4">
            <div className="flex flex-wrap items-start gap-3"><span className="pt-0.5 text-xs text-cyan-200">{String(entry.position).padStart(2, '0')}</span><button type="button" className="min-w-0 flex-1 text-left text-sm font-semibold leading-relaxed text-white hover:text-cyan-200" onClick={() => void preview(entry)}>{entry.title}</button>{(entry.article_date || entry.category) && <span className="pt-0.5 text-xs text-slate-300">{entry.article_date || entry.category}</span>}<span className={`shrink-0 rounded-full border px-2 py-0.5 text-xs ${statusColors[entry.usage_status]}`}>{statusLabels[entry.usage_status]}</span></div>
            {entry.usage_status === 'used' && <p className="mt-2 text-xs text-emerald-200">使用日期：{entry.used_on}{entry.publish_account ? ` · ${entry.publish_account}` : ''}{entry.publish_url && <> · <a href={entry.publish_url} target="_blank" rel="noopener noreferrer" className="underline">查看发布文章</a></>}</p>}
            {entry.usage_note && <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-300">备注：{entry.usage_note}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" disabled={loading[entry.key]} className={`${smallButton} border-cyan-600 text-cyan-100`} onClick={() => void copy(entry)}>{loading[entry.key] ? <Loader2 className="size-3.5 animate-spin" /> : copied === entry.key ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{copied === entry.key ? '已复制' : '复制图文'}</button>
                {entry.usage_status !== 'used' && <button type="button" disabled={saving[entry.key]} className={`${smallButton} border-emerald-500 bg-emerald-900 text-emerald-50`} onClick={() => void mark(entry, 'used')}>{saving[entry.key] ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}标记已使用</button>}
                {entry.usage_status === 'unused' ? <button type="button" disabled={saving[entry.key]} className={`${smallButton} border-amber-600 text-amber-100`} onClick={() => void mark(entry, 'pending')}>设为待发布</button> : <button type="button" disabled={saving[entry.key]} className={`${smallButton} border-slate-500 text-slate-200`} onClick={() => void mark(entry, 'unused')}>改为未使用</button>}
                <button type="button" disabled={saving[entry.key]} aria-expanded={!!editing[entry.key]} className={`${smallButton} border-slate-500 text-slate-200`} onClick={() => edit(entry)}>使用记录</button>
            </div>
            {editing[entry.key] && <form aria-label={`${entry.title}的使用记录`} className="mt-4 space-y-3 rounded-xl border border-slate-600 bg-[#0b1d40] p-3 sm:p-4" onSubmit={event => { event.preventDefault(); void saveUsage(entry, draft); }}><fieldset disabled={saving[entry.key]} className="space-y-3 disabled:opacity-60">
              <div className="grid gap-3 sm:grid-cols-2"><label className="block text-xs text-slate-300">使用状态<select className={`${field} mt-1`} value={draft.usage_status} onChange={event => { const status = event.target.value as UsageStatus; changeDraft(entry, { usage_status: status, used_on: status === 'used' ? draft.used_on || beijingToday() : null }); }}><option value="unused">未使用</option><option value="pending">待发布</option><option value="used">已使用</option></select></label>{draft.usage_status === 'used' && <label className="block text-xs text-slate-300">使用日期<input type="date" required className={`${field} mt-1 [color-scheme:dark]`} value={draft.used_on || beijingToday()} onChange={event => changeDraft(entry, { used_on: event.target.value })} /></label>}</div>
              <label className="block text-xs text-slate-300">发布账号（选填）<input className={`${field} mt-1`} value={draft.publish_account} maxLength={100} placeholder="例如：我的公众号" onChange={event => changeDraft(entry, { publish_account: event.target.value })} /></label>
              <label className="block text-xs text-slate-300">发布链接（选填）<input type="url" className={`${field} mt-1`} value={draft.publish_url} maxLength={2000} placeholder="https://mp.weixin.qq.com/…" onChange={event => changeDraft(entry, { publish_url: event.target.value })} /></label>
              <label className="block text-xs text-slate-300">备注（选填）<textarea className={`${field} mt-1 min-h-20 resize-y`} value={draft.usage_note} maxLength={1000} placeholder="记录修改要点、发布情况等" onChange={event => changeDraft(entry, { usage_note: event.target.value })} /></label>
              <div className="flex flex-wrap gap-2"><button type="submit" className={`${smallButton} border-cyan-400 bg-cyan-900 text-white`}>{saving[entry.key] && <Loader2 className="size-3.5 animate-spin" />}保存记录</button><button type="button" className={`${smallButton} border-slate-500 text-slate-200`} onClick={() => setEditing(state => ({ ...state, [entry.key]: false }))}>取消编辑</button></div>
            </fieldset></form>}
            {selected[entry.key] && <div className="mt-4 rounded-xl bg-white p-2 sm:p-4">{contents[entry.key] ? <iframe title={entry.title} sandbox="" srcDoc={contents[entry.key].html} className="h-[75vh] w-full border-0" /> : <p className="p-4 text-sm text-slate-700">{loading[entry.key] ? '正在加载图文…' : '读取未完成，请重试。'}</p>}</div>}
          </li>;
        })}</ol>}
      </div>;
    })}
  </div>;
}
