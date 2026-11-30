'use client';

import { FileText } from 'lucide-react';
import { WechatArticleCollections } from './wechat-article-collections';

export function WechatArticlesView({ userId }: { userId: string | null }) {
  return <section className="w-full overflow-hidden rounded-3xl bg-[#071633] text-white shadow-xl">
    <header className="bg-gradient-to-r from-[#102a59] to-[#244b98] px-6 py-7 sm:px-8">
      <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-cyan-200"><FileText className="size-4" /> 微信公众号</div>
      <h1 className="mt-2 text-3xl font-bold">文章库</h1>
      <p className="mt-2 text-sm text-sky-100">按分组或周列表查看文章，点击标题预览，点击旁边按钮复制图文。</p>
    </header>
    <div className="space-y-3 p-4 sm:p-6">
      {userId ? <WechatArticleCollections userId={userId} /> : (
        <p className="rounded-xl border border-white/15 p-5 text-sm text-slate-300">登录后查看文章。</p>
      )}
    </div>
  </section>;
}
