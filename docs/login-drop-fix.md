# 看板掉登录修复说明（2026-12-24）

## 症状
云浏览器登录后数小时又显示未登录，同步文章要反复点 163 邮箱链接。
2026-12-23 晚两次、12-24 早上同步正常、中午又掉。

## 已查清的机制
- 看板登录态存在浏览器 localStorage（key `sb-logkdsuqbachhueraqjm-auth-token`），
  每个云浏览器环境一份，环境之间不互通；派到没登录过的环境就显示未登录。
- Supabase refresh token 一次性轮换：多个标签页（看板+导入页）同时自动刷新，
  或共享同一份 session 的设备互相刷新，会触发复用检测、整族凭证被吊销，
  表现就是“过几小时自己掉”。
- 旧版交接曾静默回退复制手机 session，2026-12-23 已删除该回退；
  之后每次登录都是独立凭证，但导入页仍用默认客户端自动刷新/可能清凭证。

## 本次修复
1. `lib/supabase.ts`：固定 storageKey（与旧默认值相同，已登录设备不掉线）。
2. `components/dashboard-app.tsx`：auth 状态单源+epoch 保护（后到的 null 不覆盖刚登录状态）；
   登录事件写入 localStorage `ryan-auth-log`（含 session_id 前缀/过期时间，不含 token），再掉可查最后事件。
3. 导入页直读 access_token、绝不刷新凭证（getSession 过期时会刷新，
   新 token 没落回共享存储会触发复用检测吊销整族）；过期就提示先开看板主页。以后新导入页照此模板。
4. 新增服务端导入 `supabase/functions/muse-import`：Muse 带密钥头直接写库，
   同步不再依赖云浏览器登录态；只允许时事新闻/洞见分组，
   更新不改 usage_status，新文章一律 unused。
5. 新增 `.github/workflows/deploy-supabase-functions.yml`：
   push 到 supabase/functions/** 时自动部署函数。

## 还差用户一次性设置（做完同步永不再点邮件链接）
在 GitHub 仓库 Settings → Secrets and variables → Actions 添加两个 secret：
- `SUPABASE_ACCESS_TOKEN`：Supabase 后台 Account → Access Tokens 生成。
- `MUSE_IMPORT_SECRET`：自己定一串长随机字符，同时告诉 Muse 存入保险库，
  以后 Muse 调用服务端导入时带上。
另外确认 Supabase 函数密钥里已有 `ALLOWED_USER_ID`（session-handoff 在用同一个）。
设置后在 Actions 里手动 Run workflow 一次 “Deploy Supabase Edge Functions”，
或等下次函数文件变更自动部署。部署成功后 Muse 先用 1 篇测试导入回查，
再切换全部同步走服务端，云浏览器登录只用于看页面、不再卡同步。

## 实测口径
- 前端修复部署后：云浏览器登录一次，刷新 3 次、关标签重开、隔数小时再开，
  仍保持登录才算通过；若再掉，读 `ryan-auth-log` 最后事件定位。
- 服务端导入部署后：不登录浏览器直接导入 1 篇并回查标题/状态，才算彻底绕开。
