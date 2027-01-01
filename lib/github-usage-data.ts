export type GithubPick = {
  name: string;
  url: string;
  stars: number;
  weeklyGain: number | null;
  functionZh: string;
  reasonZh: string;
  audience: string;
};

export type GithubUsageEdition = {
  title: string;
  publishedAt: string;
  publishedAtIso: string;
  growthWindow: string;
  risingSource: string;
  rising: GithubPick[];
  established: GithubPick[];
};

export const githubUsageEditions: GithubUsageEdition[] = [
{
  "title": "GitHub 使用",
  "publishedAt": "2027-01-01 08:00:18 北京时间",
  "publishedAtIso": "2027-01-01T00:00:18Z",
  "growthWindow": "GitHub Trending 近一周榜（2027-01-01 核查）筛选，优先自媒体、副业、工作提效和 AI 使用方向；飙升组周增取 2026-12-31 GitHub Trending 周榜快照口径。OpenGithubs 周榜最新为 2026.12.22—2026.12.27 一期（20261228.md），作交叉参考，该榜靠前项目多为底层或与本期方向无关，未混用其周增数字。星数为 2027-01-01 核实值，高星组无可靠周增数据，weeklyGain 留空。",
  "risingSource": "https://github.com/trending?since=weekly",
  "rising": [
    {
      "name": "Panniantong/Agent-Reach",
      "url": "https://github.com/Panniantong/Agent-Reach",
      "stars": 131769,
      "weeklyGain": 8092,
      "functionZh": "给 AI 智能体一条命令读和搜 X、Reddit、YouTube、GitHub、B站、小红书等平台内容。",
      "reasonZh": "本期周增约 8092，12 月 28 日仍有提交。做自媒体选题和对标调研时，理论上能把几个平台的帖子、评论和视频字幕收进同一条流程，少来回切网站；但这类工具常要用到登录状态或 Cookie，装之前先审脚本、只给最小权限，不要拿主力账号直接试，各平台规则也要先看，未解决议题已有 337 个。",
      "audience": "做自媒体调研、想让智能体跨平台找资料的人"
    },
    {
      "name": "sergebulaev/linkedin-skills",
      "url": "https://github.com/sergebulaev/linkedin-skills",
      "stars": 9783,
      "weeklyGain": 2790,
      "functionZh": "12 个给 Claude Code 和 Codex 用的 LinkedIn 技能，帮写帖子、评论、回复和一周发布计划。",
      "reasonZh": "周增约 2790，最近一次提交在 12 月 23 日。它真正能借的不是 LinkedIn 本身，而是把口述素材变成草稿、再排一周选题的写法，可以改到小红书和 X 的内容排期上；可选的抓取和自动发布部分有账号受限风险，只用写作部分、手动粘贴发布更稳，装技能前先看脚本。",
      "audience": "想把发帖排期和草稿流程交给智能体的人"
    },
    {
      "name": "anhao/ai-pose-gallery-zh",
      "url": "https://github.com/anhao/ai-pose-gallery-zh",
      "stars": 13717,
      "weeklyGain": 2377,
      "functionZh": "AI 人物参考工作台兼 ComfyUI 插件，带 1000 张原创人物设定图、姿势深度图、服装和肖像参考。",
      "reasonZh": "周增约 2377，12 月 29 日仍有提交。做小红书或短视频封面时，先用人物三视图和姿势图把构图定住，再生成，能少抽几次卡；注意生成的图不能冒充新闻照片或真人，公众号时事配图仍要用真实照片，它只适合做参考和虚构人物素材。",
      "audience": "做封面、人物设定和 ComfyUI 出图的人"
    },
    {
      "name": "shinyobjectz/raea",
      "url": "https://github.com/shinyobjectz/raea",
      "stars": 9538,
      "weeklyGain": 2202,
      "functionZh": "让 AI 用 TypeScript 写视频、动效、3D 和游戏，在自己电脑的显卡上渲染。",
      "reasonZh": "周增约 2202，12 月 31 日还有提交，维护很活跃。短视频里的数据动画、产品演示和片头可以用代码生成、改字改数字不用重剪；但项目还很新，许可证也不是常见开源协议，商用前先读清条款，显卡和学习成本也要算进去。",
      "audience": "做短视频动效、演示片和数据动画的人"
    },
    {
      "name": "OpenBMB/VoxCPM",
      "url": "https://github.com/OpenBMB/VoxCPM",
      "stars": 47137,
      "weeklyGain": 1958,
      "functionZh": "多语言文字转语音模型，可按文字描述设计声音，也可凭样本克隆声音，在自己电脑上运行。",
      "reasonZh": "周增约 1958，但最近一次提交停在 11 月 9 日，热度涨、代码更新慢，要留意。给短视频和有声内容配旁白、改一句不用整段重录，是它最实际的用法；克隆真人声音必须有本人同意，生成音频建议标注，不要拿去冒充真人，未解决议题有 211 个。",
      "audience": "做短视频旁白、有声内容和配音的人"
    }
  ],
  "established": [
    {
      "name": "firecrawl/firecrawl",
      "url": "https://github.com/firecrawl/firecrawl",
      "stars": 227339,
      "weeklyGain": null,
      "functionZh": "把网页抓取和搜索变成智能体能直接读的干净文本和结构化数据。",
      "reasonZh": "星数已超过 22 万，12 月 31 日仍有提交。做选题调研、竞品页面整理和资料库时，能把网页正文抽成 Markdown 喂给 AI，省复制粘贴；自建部署不轻，云服务有额度费用，抓取要守网站规则和版权，不要整站搬运别人的内容，未解决议题有 1299 个。",
      "audience": "做资料调研、竞品整理和 AI 知识库的人"
    },
    {
      "name": "CherryHQ/cherry-studio",
      "url": "https://github.com/CherryHQ/cherry-studio",
      "stars": 55024,
      "weeklyGain": null,
      "functionZh": "桌面 AI 工作台，一个应用里接多个模型，带知识库、技能、MCP 和智能体。",
      "reasonZh": "星数约 5.5 万，仍在活跃维护。写公众号、贴图和小红书时，把不同模型放在一处对比初稿、查资料，不用开一排网页；但未解决议题已超过 4300 个，功能堆得多就容易出小毛病，模型接口的费用和数据去向也要自己核对。",
      "audience": "日常重度用 AI 写稿和查资料的人"
    },
    {
      "name": "mifi/lossless-cut",
      "url": "https://github.com/mifi/lossless-cut",
      "stars": 47856,
      "weeklyGain": null,
      "functionZh": "无损剪切视频和音频的桌面工具，切片段不用重新编码。",
      "reasonZh": "星数约 4.8 万，12 月 30 日仍有提交，老项目还在维护。短视频素材先粗剪、把长视频切成几段再进剪辑软件，它速度快又不掉画质；它只做切割合并，不替代正式剪辑，关键帧位置会影响切点精度，切完要检查开头结尾。",
      "audience": "做短视频、需要快速切素材的人"
    },
    {
      "name": "ShareX/ShareX",
      "url": "https://github.com/ShareX/ShareX",
      "stars": 42916,
      "weeklyGain": null,
      "functionZh": "Windows 截图录屏工具，一键截区域、标注、录 GIF，还能上传到多种目的地。",
      "reasonZh": "星数约 4.3 万，12 月 28 日仍有提交。做教程、产品图和对标收藏时，截图加箭头加马赛克一条龙，比系统截图省事；自动上传目的地要逐个核对，别把带个人信息的截图传到公开链接，快捷键也要和现有软件错开。",
      "audience": "在 Windows 上做教程、截图和素材整理的人"
    },
    {
      "name": "activepieces/activepieces",
      "url": "https://github.com/activepieces/activepieces",
      "stars": 26414,
      "weeklyGain": null,
      "functionZh": "可视化工作流自动化平台，带 AI 智能体和大量 MCP 连接器，可自建部署。",
      "reasonZh": "星数约 2.6 万，12 月 31 日仍有提交。副业里把表单、表格、邮件和 AI 摘要串成自动流程，能少做重复搬运；自建要自己维护服务器和账号密钥，连接器权限给最小范围，先拿不重要的数据试跑，未解决议题有 1002 个。",
      "audience": "想把副业和办公重复活自动化的人"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-30 08:02:06 北京时间",
  "publishedAtIso": "2026-12-30T00:02:06Z",
  "growthWindow": "GitHub Trending 近一周榜（2026-12-30 核查）与 Hotfork 2026-12-29 周榜快照合并筛选，优先自媒体、副业、工作提效和 AI 使用方向；飙升组周增取 Hotfork 12-29 快照的近一周口径。OpenGithubs 周榜最新为 2026.12.22—2026.12.27 一期（20261228.md），作交叉参考，其中 langbot-app/LangBot 在该榜周增 1469，与 Hotfork 口径不同，未混用。星数为 2026-12-30 核实值，高星组无可靠周增数据，weeklyGain 留空。",
  "risingSource": "https://github.com/trending?since=weekly",
  "rising": [
    {
      "name": "stablyai/orca",
      "url": "https://github.com/stablyai/orca",
      "stars": 222926,
      "weeklyGain": 19558,
      "functionZh": "用自己已有的 Claude Code、Codex 等订阅同时跑一队智能体，支持桌面、手机和远程运行环境。",
      "reasonZh": "本期周增约 19558，是这组里涨得最猛的，12 月 29 日仍有更新记录。同时跑公众号、贴图、看板几条线时，把找资料、写初稿、做检查拆给几个智能体并行，理论上能省等待时间；但未解决议题已超过一万五千个，迭代非常快、稳定性要自己验，先拿不重要的任务试，账号权限、付费和删除类操作不要放手让一队智能体自己做。",
      "audience": "想让多个 AI 智能体并行干活、又有多条内容线要盯的人"
    },
    {
      "name": "0x0funky/agent-sprite-forge",
      "url": "https://github.com/0x0funky/agent-sprite-forge",
      "stars": 12964,
      "weeklyGain": 3153,
      "functionZh": "给智能体用的技能包，把一句需求变成 2D 游戏素材：角色、动作、地图，甚至能在浏览器里玩的完整小游戏。",
      "reasonZh": "周增约 3153，12 月 29 日仍有更新，未解决议题只有 10 个。想试小游戏副业、给短视频做像素风演示素材，或做互动贴图时，可以先低成本做出能玩的原型看效果，不用先请美术；生成素材的商用授权和与现有游戏形象的相似度要自己核对，技能包安装前也要看清脚本会执行什么。",
      "audience": "想试小游戏、互动内容和像素风素材的自媒体与副业探索者"
    },
    {
      "name": "langbot-app/LangBot",
      "url": "https://github.com/langbot-app/LangBot",
      "stars": 27896,
      "weeklyGain": 1952,
      "functionZh": "让 AI 智能体进聊天软件干活，支持企业微信、公众号、飞书、钉钉、QQ 等平台，带工作流、知识库和插件。",
      "reasonZh": "周增约 1952，12 月 29 日仍有更新，项目从 2022 年做到现在不算新面孔。公众号留言多、社群里反复有人问同样问题时，可以先接知识库做答疑草稿，省人工翻资料；接入聊天平台要守各平台规则，账号凭证和读者数据别乱放，对外自动回复更要先人工审，别让机器人直接替你发。",
      "audience": "公众号、社群运营者，想给读者问答加 AI 助手的作者"
    },
    {
      "name": "Jakubantalik/transitions.dev",
      "url": "https://github.com/Jakubantalik/transitions.dev",
      "stars": 8674,
      "weeklyGain": 1405,
      "functionZh": "UI 动效智能体加 66 个打磨过的转场效果库，并提供可套进工作流的技能。",
      "reasonZh": "周增约 1405，12 月 29 日仍有更新。做个人看板、落地页或短视频里的页面演示时，借现成转场能让界面显得利落些，省自己调动画参数的时间；动效别堆太多，手机上卡顿和眼花都伤体验，上线前在真机上看一遍，引用效果时也核对仓库的授权说明。",
      "audience": "做看板、落地页和产品演示视频、想提升界面质感的人"
    },
    {
      "name": "NVIDIA/garak",
      "url": "https://github.com/NVIDIA/garak",
      "stars": 13744,
      "weeklyGain": 2314,
      "functionZh": "NVIDIA 开源的大模型漏洞扫描器，用来检测模型或智能体容易被套话、越狱和泄露信息的弱点。",
      "reasonZh": "周增约 2314，12 月 29 日仍有更新，未解决议题 774 个。自己做公众号问答机器人、客服智能体对外之前，先用它扫一遍常见攻击话术，比上线后被读者套出系统提示词再补救强；扫描通过不等于绝对安全，测试本身也消耗模型调用费用，只测自己有权测的系统，不要拿去攻击别人的服务。",
      "audience": "准备把 AI 机器人对外开放、担心被套话和滥用的人"
    }
  ],
  "established": [
    {
      "name": "ollama/ollama",
      "url": "https://github.com/ollama/ollama",
      "stars": 191871,
      "weeklyGain": null,
      "functionZh": "在自己电脑上跑 DeepSeek、Qwen、Gemma 等开源大模型，一条命令下载和启动。",
      "reasonZh": "19 万多星，12 月 29 日仍有更新，是本地跑模型最常见的入口。批量给贴图标题分类、整理对标笔记、做不联网的初稿处理，可以先用本地模型降成本，素材也不用传云端；本地效果取决于电脑配置和模型大小，写正式文章的质量通常不如云端大模型，模型各自的商用授权也要看清。",
      "audience": "想低成本批量处理文本、又在意素材不出本机的人"
    },
    {
      "name": "infiniflow/ragflow",
      "url": "https://github.com/infiniflow/ragflow",
      "stars": 96653,
      "weeklyGain": null,
      "functionZh": "开源 RAG 引擎，把文档做成可检索的知识库，给智能体提供带出处的上下文。",
      "reasonZh": "9 万多星，12 月 29 日仍有更新。对标收藏、创作规则、历史文章攒多了以后，做成知识库让智能体先查再写，能减少凭记忆瞎编；部署比普通聊天工具重，文档切分和清洗质量直接决定答得准不准，含个人信息和账号数据的资料不要整包塞进去，先拿公开规则文件试。",
      "audience": "资料越攒越多、想让 AI 查着自己的库干活的创作者"
    },
    {
      "name": "lobehub/lobehub",
      "url": "https://github.com/lobehub/lobehub",
      "stars": 87010,
      "weeklyGain": null,
      "functionZh": "开源的智能体工作台，把多个智能体放进团队聊天里协作，支持技能、MCP 工具和任务管理。",
      "reasonZh": "8 万多星，12 月 29 日仍有更新。想把选题、写作、检查拆成几个固定角色长期用，可以在这里试多智能体分工，比每次新开对话重新交代背景省事；自部署要自己管账号、密钥和权限，智能体能调的工具越多、误操作面越大，先只给只读和草稿类权限。",
      "audience": "想把 AI 分工固定下来、长期跑内容流水线的人"
    },
    {
      "name": "makeplane/plane",
      "url": "https://github.com/makeplane/plane",
      "stars": 64819,
      "weeklyGain": null,
      "functionZh": "开源项目管理平台，管理任务、迭代、文档和需求分拣，是 Jira、Linear 等工具的替代选择。",
      "reasonZh": "6 万多星，12 月 29 日仍有更新。公众号、贴图、小红书几条线并行时，用看板把选题、制作、待审、已发排清楚，比散在聊天记录里好找；一个人用可能偏重，自部署还要维护数据库和备份，先想清楚是不是现有看板加表格就够，别为工具再养一套系统。",
      "audience": "多条项目线并行、任务容易散落各处的人"
    },
    {
      "name": "metabase/metabase",
      "url": "https://github.com/metabase/metabase",
      "stars": 51183,
      "weeklyGain": null,
      "functionZh": "开源商业智能工具，把表格和数据库变成可视化报表与数据看板，不写代码也能做图表。",
      "reasonZh": "5 万多星，12 月 29 日仍有更新。把公众号阅读、贴图数据、亚马逊选品记录定期导入做趋势图，复盘时一眼能看出哪类标题在涨、哪条线在掉，比逐篇翻后台截图强；前提是数据先整理成干净表格，连接含订单和收入的数据库时权限要收紧，不要把看板链接随便外发。",
      "audience": "要定期复盘阅读、收入和选品数据的内容与电商从业者"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-28 08:00:27 北京时间",
  "publishedAtIso": "2026-12-28T00:00:27Z",
  "growthWindow": "GitHub Trending 近一周榜（2026-12-28 核查）与 GitChart 2026-12-21—12-27 周报、AI hot 2026-12-27 周榜合并筛选，优先自媒体、副业、工作提效和 AI 使用方向。OpenGithubs 周榜最新仍为 2026.12.15—2026.12.20 一期，未作为本期周增口径。ccch1mneyyy/dsh-Go、HKUDS/Vibe-Trading、Thysrael/Horizon 的周增取 GitChart 12-21—12-27 口径；nextlevelbuilder/ui-ux-pro-max-skill、debpalash/VoiceStudio 的周增取 AI hot 12-27 周榜本期新增口径。星数为 2026-12-28 核实值。",
  "risingSource": "https://github.com/trending?since=weekly",
  "rising": [
    {
      "name": "ccch1mneyyy/dsh-Go",
      "url": "https://github.com/ccch1mneyyy/dsh-Go",
      "stars": 81758,
      "weeklyGain": 15270,
      "functionZh": "把 DeepSeek Harness、Claude Code、Codex 等智能体装进口袋的跨平台客户端，可在手机本机运行，也能遥控自己的电脑。",
      "reasonZh": "本期周增约 15270，12 月 28 日凌晨仍有提交，维护很活跃。人在外面时用手机盯长任务、补一句指令、看智能体做到哪一步，对同时跑公众号、贴图和看板多条线的人很对路；但未解决议题已超过两千个，说明还在快速迭代，遥控电脑等于把操作权限交出去，先在测试设备试，账号、支付和删除类操作不要远程放手让它做。",
      "audience": "想用手机盯智能体长任务、又常不在电脑前的人"
    },
    {
      "name": "nextlevelbuilder/ui-ux-pro-max-skill",
      "url": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "stars": 173827,
      "weeklyGain": 5765,
      "functionZh": "给 AI 智能体用的设计技能包，提供跨平台 UI/UX 的配色、字体、版式和组件规范，让生成的页面少一点模板味。",
      "reasonZh": "17 万多星，本期新增约 5765，12 月 28 日早上仍有提交。做个人看板、贴图文字页、小红书图文排版时，可先让它给几套配色和版式方案再挑，比凭感觉堆元素省时间；技能包本质是给智能体的指令和数据，安装前先看清它会让智能体执行什么，别直接装来历不明的同名包，生成结果也要自己审一遍再上看板。",
      "audience": "做看板、图文排版和落地页、想让 AI 做得好看一点的人"
    },
    {
      "name": "HKUDS/Vibe-Trading",
      "url": "https://github.com/HKUDS/Vibe-Trading",
      "stars": 44291,
      "weeklyGain": 3586,
      "functionZh": "个人交易智能体，可用对话做行情研究、策略讨论、回测和模拟交易。",
      "reasonZh": "周增约 3586，12 月 28 日凌晨仍有提交。想把副业往量化研究方向试的人，可以先用它练策略想法和回测流程，成本比自己搭一套低；回测好看不等于实盘能赚钱，行情数据和接口也要核对口径，先只做研究和模拟，不要一上来就接真实资金自动下单。",
      "audience": "想低成本试量化研究和策略回测的副业探索者"
    },
    {
      "name": "debpalash/VoiceStudio",
      "url": "https://github.com/debpalash/VoiceStudio",
      "stars": 136549,
      "weeklyGain": 2394,
      "functionZh": "本地运行的语音工作室，支持声音克隆、视频配音、听写转录和有声书制作，号称覆盖 646 种语言。",
      "reasonZh": "13 万多星，本期新增约 2394，12 月 28 日早上仍有提交。做短视频口播、给图文配旁白、把录音转字幕，都能在本地一次处理，不用把素材传到云端；声音克隆只能用自己或已获授权的声音，克隆他人声音冒充本人有法律和平台风险，本地跑大模型也吃显卡和内存，先拿短片段试效果和耗时。",
      "audience": "做短视频配音、字幕和有声内容的自媒体作者"
    },
    {
      "name": "Thysrael/Horizon",
      "url": "https://github.com/Thysrael/Horizon",
      "stars": 20994,
      "weeklyGain": 2691,
      "functionZh": "AI 新闻雷达，从 RSS、Hacker News、Reddit、GitHub 等来源收集、筛选、去重，生成中英文每日简报。",
      "reasonZh": "周增约 2691，12 月 28 日凌晨仍有提交，中文简报是现成的。做公众号和贴图选题时，可和现有热搜简报对照着看，补海外和科技圈的线索，少漏题；它做的是聚合和摘要，不替你核实真假，简报里的数字和结论写进文章前仍要回原始报道核对，接入的模型和数据源也要自己配密钥。",
      "audience": "每天要扫热点找选题的公众号、贴图作者"
    }
  ],
  "established": [
    {
      "name": "anthropics/skills",
      "url": "https://github.com/anthropics/skills",
      "stars": 212822,
      "weeklyGain": null,
      "functionZh": "Anthropic 官方的 Agent Skills 公共仓库，收录文档处理、办公自动化等打磨过的技能包。",
      "reasonZh": "21 万多星，12 月 22 日仍有提交，是智能体技能的官方源头之一。想给自己的智能体加做文档、表格、演示文稿这类固定流程，先在这里找官方写法，比在榜单上随便装热门技能稳妥；技能包里可能带脚本，装之前仍要逐个看清它会执行什么、要什么权限，不要整仓无脑全装。",
      "audience": "想给 AI 智能体加办公和文档技能、又在意来源的人"
    },
    {
      "name": "microsoft/markitdown",
      "url": "https://github.com/microsoft/markitdown",
      "stars": 204863,
      "weeklyGain": null,
      "functionZh": "微软开源的 Python 工具，把 PDF、Office 文档等文件转成 Markdown，方便喂给大模型。",
      "reasonZh": "20 万多星，最近一次提交在 12 月 14 日，维护节奏稳。把资料、报告、表格转成干净文本再让 AI 总结或改写成文章素材，能省很多复制粘贴和格式清理；复杂排版、扫描件和表格转完可能丢结构，重要数字转完要对着原文抽查一遍。",
      "audience": "常把文档资料喂给 AI 做总结和写作的人"
    },
    {
      "name": "localsend/localsend",
      "url": "https://github.com/localsend/localsend",
      "stars": 106722,
      "weeklyGain": null,
      "functionZh": "开源跨平台文件互传工具，类似隔空投送，可在手机、Windows、Mac 之间传文件。",
      "reasonZh": "10 万多星，12 月 26 日仍有提交。手机拍的素材、截图要传到电脑做贴图和文章时，不用再绕微信文件传输助手，也不用数据线；设备要在同一局域网，传大文件前确认两边连的是同一个 Wi-Fi，公共网络下注意接收确认，别随手点接受陌生设备的文件。",
      "audience": "常在手机和电脑之间传素材图片视频的人"
    },
    {
      "name": "opendatalab/MinerU",
      "url": "https://github.com/opendatalab/MinerU",
      "stars": 87146,
      "weeklyGain": null,
      "functionZh": "上海 AI 实验室的文档解析工具，把复杂 PDF 和 Office 文档转成大模型能用的 Markdown/JSON，保留版式、表格和公式。",
      "reasonZh": "8 万多星，12 月 27 日仍有提交。遇到带表格、公式、双栏排版的长 PDF，普通复制会乱序，用它解析后再让 AI 提炼，素材质量高得多；完整模型体积大、吃性能，普通文档先用轻量办法，解析结果里的表格数字仍要抽查。",
      "audience": "要把长 PDF 和报告变成写作素材的人"
    },
    {
      "name": "DIYgod/RSSHub",
      "url": "https://github.com/DIYgod/RSSHub",
      "stars": 47836,
      "weeklyGain": null,
      "functionZh": "把微博、B站、知乎、YouTube 等没有 RSS 的站点，变成可订阅的 RSS 源。",
      "reasonZh": "4 万多星，12 月 27 日仍有提交，路由一直在新增。给对标账号和热点来源建订阅后，选题雷达能自动收新帖，配合简报工具少刷手机；各站点改版会让个别路由失效，自建实例也要自己维护，只订阅公开内容、遵守各平台规则，不要拿它批量抓取受限内容。",
      "audience": "想自动盯对标账号和热点来源的自媒体作者"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-25 08:01:28 北京时间",
  "publishedAtIso": "2026-12-25T00:01:28Z",
  "growthWindow": "OpenGithubs 周榜 2026.12.15—2026.12.20（截至 2026-12-25 核查仍为最新一期）与 GitHub Trending 近一周榜（2026-12-25 核查）合并筛选，优先自媒体、副业、工作提效和 AI 使用方向。saadkamal/opensky、magnitudedev/magnitude 的周增取 OpenGithubs 周榜；kalil0321/reverse-api-engineer、sickn33/agentic-awesome-skills 的周增取 Trending 近一周榜口径；PopostAI/popost 在近一周榜单在榜，但未可靠抓到周增数字，留空不编。星数为 2026-12-25 核实值。",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "PopostAI/popost",
      "url": "https://github.com/PopostAI/popost",
      "stars": 10585,
      "weeklyGain": null,
      "functionZh": "用 AI 智能体把 TikTok、Instagram、YouTube 等平台的爆款视频和图文链接，转成可编辑的复刻项目，带 200 多个模板，可本地免费运行。",
      "reasonZh": "近一周榜单在榜，12 月 24 日仓库仍有更新活动。做小红书、贴图和短视频时，适合拆对标帖的版式和节奏、把灵感快速做成自己的草稿；注意只能借结构和打法，原文案、原图和原视频不要照搬，发布前要换成自己的内容并核对平台规则。",
      "audience": "做图文和短视频、想拆对标并快速做草稿的自媒体作者"
    },
    {
      "name": "saadkamal/opensky",
      "url": "https://github.com/saadkamal/opensky",
      "stars": 8144,
      "weeklyGain": 3351,
      "functionZh": "跨 macOS、Windows、Linux 的桌面语音智能体，可用 ChatGPT、Gemini Live 语音或文字操控电脑，也可接 Ollama、Whisper 离线运行。",
      "reasonZh": "OpenGithubs 周榜在榜、周增 3351，12 月 24 日仓库仍有更新活动。比只支持 Mac 的同类工具更适合 Windows 日常提效，可试着语音打开页面、整理素材；但项目 12 月中旬才建、未解决议题不少，又需要屏幕和操作权限，只在测试环境试，支付和账号安全操作不要交给它。",
      "audience": "想在 Windows 上试语音操控电脑做日常提效的人"
    },
    {
      "name": "magnitudedev/magnitude",
      "url": "https://github.com/magnitudedev/magnitude",
      "stars": 24983,
      "weeklyGain": 3549,
      "functionZh": "开源本地推理引擎，把模型分散放到显卡、内存和固态硬盘上，让普通 Mac 和 PC 也能跑大模型。",
      "reasonZh": "OpenGithubs 周榜在榜、周增 3549，12 月 24 日仓库仍有更新活动。想在本地试 AI 写作、整理素材又不想一直付接口费的人可以关注；实际速度很看电脑配置，模型越大越吃内存和硬盘，下载模型前先核对授权和体积，别指望老电脑跑出云端大模型的效果。",
      "audience": "想本地跑大模型、降低 AI 使用成本的人"
    },
    {
      "name": "kalil0321/reverse-api-engineer",
      "url": "https://github.com/kalil0321/reverse-api-engineer",
      "stars": 9954,
      "weeklyGain": 2748,
      "functionZh": "把网站逆向成带类型的 API 客户端，可配合 Claude Code、Codex、Cursor、OpenCode 使用。",
      "reasonZh": "GitHub Trending 近一周榜在榜、周增约 2748，12 月 24 日仓库仍有更新活动。做副业工具或整理公开数据时，把网页操作变成可复用接口能省很多重复点击；只能用在自己有权访问的数据上，遵守目标网站条款和频率限制，登录态和密钥不要写进代码或外传。",
      "audience": "做副业小工具、想把网页数据整理自动化的开发者"
    },
    {
      "name": "sickn33/agentic-awesome-skills",
      "url": "https://github.com/sickn33/agentic-awesome-skills",
      "stars": 54911,
      "weeklyGain": 2983,
      "functionZh": "面向 Claude Code、Codex、Cursor、Gemini CLI 的智能体技能合集，官方称有 3946 多个可复用技能，带本地目录发现和计划预览。",
      "reasonZh": "GitHub Trending 近一周榜在榜、周增约 2983，12 月 24 日仓库仍有更新活动。找自媒体、办公类现成技能时可当目录翻，省自己从零写流程的时间；但技能包是供应链风险高发区，装任何一个前都要核对作者、审源码和安装脚本，不看星数和榜单直接装，更不要整包全装。",
      "audience": "重度用 AI 智能体、想找现成技能但愿意先审计的人"
    }
  ],
  "established": [
    {
      "name": "harry0703/MoneyPrinterTurbo",
      "url": "https://github.com/harry0703/MoneyPrinterTurbo",
      "stars": 150702,
      "weeklyGain": null,
      "functionZh": "利用 AI 大模型和自动化工作流，根据主题或关键词一键生成带配音字幕的高清短视频。",
      "reasonZh": "15 万多星，12 月 24 日仓库仍有更新活动，是 AI 短视频流水线的代表项目。适合批量试选题、做口播类短视频草稿，降副业试错成本；素材、配音和背景音乐的授权要逐项核对，生成内容也要人工审一遍再发，别把批量生成当成保证有播放。",
      "audience": "想批量试短视频选题的自媒体和副业作者"
    },
    {
      "name": "openai/whisper",
      "url": "https://github.com/openai/whisper",
      "stars": 115483,
      "weeklyGain": null,
      "functionZh": "OpenAI 开源的语音识别模型，可把音频和视频里的话转成文字。",
      "reasonZh": "11 万多星，12 月 24 日仓库仍有更新活动。给短视频加字幕、把访谈和直播录音转成文案素材、整理会议记录都能用，是自媒体和办公的刚需工具；模型越大转写越准但越吃电脑性能，中文专有名词和人名转完要人工校对。",
      "audience": "做视频字幕、访谈整理和会议记录的人"
    },
    {
      "name": "browser-use/browser-use",
      "url": "https://github.com/browser-use/browser-use",
      "stars": 124284,
      "weeklyGain": null,
      "functionZh": "给 AI 智能体用的浏览器基础设施，让智能体能打开网页、点击和填写，带 MCP 等接入方式。",
      "reasonZh": "12 万多星，12 月 24 日仓库仍有更新活动。做选题调研、对标收集、后台数据整理这类重复网页活时值得了解；只能在自己有权操作的账号和页面上用，遵守平台规则，不要用它绕过平台对自动化访问的限制，敏感账号操作仍应人工确认。",
      "audience": "想把重复网页调研和整理交给智能体的人"
    },
    {
      "name": "unclecode/crawl4ai",
      "url": "https://github.com/unclecode/crawl4ai",
      "stars": 89383,
      "weeklyGain": null,
      "functionZh": "面向 AI 智能体的开源网页抓取和提取工具，把网页内容整理成适合大模型读取的格式，可自托管。",
      "reasonZh": "8 万多星，12 月 24 日仓库仍有更新活动。收集对标文章、热搜资料、竞品页面时，把网页干净地转成文本能省大量复制粘贴；抓取要遵守目标网站条款和频率限制，只抓自己有权使用的内容，云版和自托管版的费用与数据去向先看清。",
      "audience": "做内容调研、资料收集和知识库的人"
    },
    {
      "name": "open-webui/open-webui",
      "url": "https://github.com/open-webui/open-webui",
      "stars": 161978,
      "weeklyGain": null,
      "functionZh": "友好的 AI 对话界面，支持 Ollama 本地模型和 OpenAI 等接口，可自托管。",
      "reasonZh": "16 万多星，12 月 24 日仓库仍有更新活动。把本地模型和多个接口收进一个界面，日常写作、整理选题、试不同模型都方便，也适合给副业做内部 AI 工具；自托管要自己管账号和访问权限，不要把带密钥的服务直接暴露到公网。",
      "audience": "想自建 AI 对话入口、统一管理多个模型的人"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-23 08:04:07 北京时间",
  "publishedAtIso": "2026-12-23T00:04:07Z",
  "growthWindow": "OpenGithubs 周榜 2026.12.15—2026.12.20 与 GitHub Trending 近一周榜（2026-12-23 核查）合并筛选，优先自媒体、副业、工作提效和 AI 使用方向。freefall、cursor/plugins、ACE-Music-V1-Flash 的周增取 OpenGithubs 周榜；mattpocock/skills 与 fastrepl/anarlog 在 Trending 近一周榜在榜，但未可靠抓到周增数字，留空不编。星数为 2026-12-23 核实值。",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "walidboulanouar/freefall",
      "url": "https://github.com/walidboulanouar/freefall",
      "stars": 40170,
      "weeklyGain": 27283,
      "functionZh": "macOS 语音加屏幕智能体，说话就能让它看屏幕、点界面，可接不同模型。",
      "reasonZh": "OpenGithubs 周榜第 1 名，周增 27283，12 月 23 日仓库仍在更新。做自媒体时可试着让它批量打开后台、整理素材页面，但它是 12 月 15 日才建的新项目、未解决议题很多，又要屏幕和操作权限；只在测试环境试，不要把支付、账号安全这类敏感操作交给它，Windows 用户还要注意它主打 macOS。",
      "audience": "用 Mac、想试语音操控电脑做日常提效的人"
    },
    {
      "name": "cursor/plugins",
      "url": "https://github.com/cursor/plugins",
      "stars": 27164,
      "weeklyGain": 2792,
      "functionZh": "Cursor 官方插件规范和官方插件仓库。",
      "reasonZh": "OpenGithubs 周榜在榜、周增 2792，12 月 22 日仍在更新，官方维护。用 AI 写看板、贴图排版脚本或副业小工具时，先看官方插件怎么接，比来路不明的第三方插件稳；装之前仍要看清每个插件要的权限和会不会把代码发到外部服务。",
      "audience": "在用 Cursor 写代码、做自媒体工具或副业项目的人"
    },
    {
      "name": "ACE-Music/ACE-Music-V1-Flash",
      "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash",
      "stars": 7655,
      "weeklyGain": 2746,
      "functionZh": "在本机用文字生成整首歌的开源音乐模型，支持 MLX、PyTorch/vLLM 等运行方式。",
      "reasonZh": "OpenGithubs 周榜在榜、周增 2746，12 月 23 日仍在更新。短视频缺配乐时可先本地生成小样试听、降一点找素材的时间；但项目 12 月 11 日才建、还很新，对电脑性能有要求，生成音乐的商用授权和平台版权规则要先核对，别直接拿去变现发布。",
      "audience": "做短视频、想本地试 AI 配乐的自媒体作者"
    },
    {
      "name": "mattpocock/skills",
      "url": "https://github.com/mattpocock/skills",
      "stars": 355436,
      "weeklyGain": null,
      "functionZh": "工程师 Matt Pocock 从自己 .agents 目录整理出的智能体技能合集。",
      "reasonZh": "登上 GitHub 近一周 Trending，12 月 22 日仍在更新，星数很高。里面把常用的智能体干活方法做成可复用技能，适合借鉴来给公众号、贴图这类重复流程定规矩；这是个人经验合集不是官方标准，套用前先在自己的小任务上验证，别整包照搬。",
      "audience": "重度用 AI 智能体、想把重复工作流程化的人"
    },
    {
      "name": "fastrepl/anarlog",
      "url": "https://github.com/fastrepl/anarlog",
      "stars": 13250,
      "weeklyGain": null,
      "functionZh": "开源、本地优先的 AI 会议记事本，不用机器人进会，数据存本地 SQLite，自带模型密钥。",
      "reasonZh": "登上 GitHub 近一周 Trending，12 月 23 日仍在更新。开会、访谈、复盘时记要点能省整理时间，本地存数据对隐私友好；录音前要先取得对方同意，中文转写和总结质量要自己实测，重要纪要别只靠 AI 版本。",
      "audience": "常开会或做访谈、又在意记录隐私的人"
    }
  ],
  "established": [
    {
      "name": "n8n-io/n8n",
      "url": "https://github.com/n8n-io/n8n",
      "stars": 214996,
      "weeklyGain": null,
      "functionZh": "可视化工作流自动化平台，自带 AI 能力，官方称有 400 多个集成，可自托管或用云版。",
      "reasonZh": "21 万多星，12 月 22 日仍在更新，维护很活跃。把热搜收集、表格整理、通知提醒这类重复活串成自动流程，是副业和自媒体降本的常用路子；注意它用的是 fair-code 许可、不是完全宽松的开源许可，商用前看清条款，自托管时账号密钥也要妥善保管。",
      "audience": "想把重复办公和自媒体流程自动化的个人和小团队"
    },
    {
      "name": "langgenius/dify",
      "url": "https://github.com/langgenius/dify",
      "stars": 163554,
      "weeklyGain": null,
      "functionZh": "搭建智能体工作流和 RAG 知识库应用的平台，支持多种模型和工具，可云端或自托管部署。",
      "reasonZh": "16 万多星，12 月 23 日仍在更新。把对标收藏、选题库做成能问答的知识库，或给副业做客服、文案助手，都能先在这里搭原型；模型接口费用和自托管的服务器成本要先算清，知识库里别放不该外传的私人资料。",
      "audience": "想做 AI 知识库、智能体应用或副业 AI 服务的人"
    },
    {
      "name": "Comfy-Org/ComfyUI",
      "url": "https://github.com/Comfy-Org/ComfyUI",
      "stars": 152555,
      "weeklyGain": null,
      "functionZh": "模块化扩散模型图形界面，用节点连线的方式搭 AI 生图和视频工作流。",
      "reasonZh": "15 万多星，12 月 22 日仍在更新，是本地 AI 生图的主流工具之一。适合给小红书封面、短视频画面做草稿和风格实验；但公众号和贴图配图仍应优先真实照片，不要拿生成图冒充新闻图。本地跑对显卡要求高，模型和插件的授权也要逐个看。",
      "audience": "做图文和短视频、想本地实验 AI 画面的人"
    },
    {
      "name": "remotion-dev/remotion",
      "url": "https://github.com/remotion-dev/remotion",
      "stars": 80981,
      "weeklyGain": null,
      "functionZh": "用 React 代码程序化制作视频的框架。",
      "reasonZh": "8 万多星，12 月 22 日仍在更新。数据榜单、字卡、批量口播视频这类版式固定的内容，用代码生成能大幅省重复剪辑时间，适合自媒体批量出片；需要会一点前端代码，商用和团队使用前要核对它的许可条款。",
      "audience": "想批量做版式固定短视频的自媒体作者和开发者"
    },
    {
      "name": "immich-app/immich",
      "url": "https://github.com/immich-app/immich",
      "stars": 123614,
      "weeklyGain": null,
      "functionZh": "高性能自托管照片和视频管理工具，可当自己的云相册用。",
      "reasonZh": "12 万多星，12 月 23 日仍在更新。贴图和公众号素材图越来越多时，用它把照片视频集中备份、按时间地点找图，比散在各个文件夹里好管；自托管要自己准备存储和备份，确认备份完整之前不要删手机和电脑里的原图。",
      "audience": "素材照片视频多、想自建相册和备份的人"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-21 08:03:07 北京时间",
  "publishedAtIso": "2026-12-21T00:03:07Z",
  "growthWindow": "GitHub Trending 近一周榜（2026-12-21 核查）；OpenGithubs 周榜最新一期仍为 2026.12.08—2026.12.13、与上期相同，故本期改用 Trending。星数为 2026-12-21 核实值；Trending 页只可靠抓到 cinetic 的周增，其余周增留空不编。",
  "risingSource": "https://github.com/trending?since=weekly",
  "rising": [
    {
      "name": "openai/plugins",
      "url": "https://github.com/openai/plugins",
      "stars": 12436,
      "weeklyGain": null,
      "functionZh": "OpenAI 官方插件仓库，汇集给其智能体产品用的插件。",
      "reasonZh": "登上 GitHub 近一周 Trending，12 月 18 日仍有提交，官方维护。仓库说明较简略，具体插件的可用范围和授权以各插件目录说明为准，装之前先看清它要哪些权限，不要见插件就全装。",
      "audience": "在用 OpenAI 智能体产品、想找官方插件的人"
    },
    {
      "name": "shanraisshan/claude-code-best-practice",
      "url": "https://github.com/shanraisshan/claude-code-best-practice",
      "stars": 74427,
      "weeklyGain": null,
      "functionZh": "Claude Code 最佳实践合集，从随手写代码过渡到用智能体工程化干活。",
      "reasonZh": "近一周 Trending 靠前，12 月 20 日仍在更新，7.4 万星说明受众很广。属于经验合集不是官方文档，做法要结合自己的项目验证，别把别人的流程原样搬过来。",
      "audience": "重度使用 Claude Code、想把工作流规范化的人"
    },
    {
      "name": "Ray-lea/Argus",
      "url": "https://github.com/Ray-lea/Argus",
      "stars": 29095,
      "weeklyGain": null,
      "functionZh": "现代化的 Windows 任务管理器，用 Rust 和 GPUI Kit 构建。",
      "reasonZh": "近一周 Trending 在榜，12 月 20 日仍有提交，维护很活跃，界面和进程、网络历史查看比系统自带更细。项目 10 月才建、还很新，稳定性未经长期验证，系统工具类软件只从官方仓库下载。",
      "audience": "Windows 用户里嫌自带任务管理器不够用的人"
    },
    {
      "name": "Leonxlnx/cinetic",
      "url": "https://github.com/Leonxlnx/cinetic",
      "stars": 6827,
      "weeklyGain": 3162,
      "functionZh": "用代码做电影感的发布短片和动态设计，由编程智能体来导演。",
      "reasonZh": "Trending 页显示一周涨 3162 星，12 月 19 日仍有提交；对做自媒体和产品宣传片的人有启发，思路是让智能体写代码生成动效。成片质量取决于提示词和素材，商用字体、音乐注意授权。",
      "audience": "做产品宣传、自媒体短片又不想全手动剪辑的人"
    },
    {
      "name": "google-gemini/gemini-skills",
      "url": "https://github.com/google-gemini/gemini-skills",
      "stars": 7435,
      "weeklyGain": null,
      "functionZh": "Google 官方的 Gemini 技能库，覆盖 Gemini API、SDK 和模型/智能体交互。",
      "reasonZh": "近一周 Trending 在榜，12 月 18 日刚新增技能，官方维护、可信度高。用 Gemini 做开发时值得先翻这里再自己写，技能更新快，引用时注意版本对应。",
      "audience": "用 Gemini API 做应用和智能体的开发者"
    }
  ],
  "established": [
    {
      "name": "microsoft/PowerToys",
      "url": "https://github.com/microsoft/PowerToys",
      "stars": 142616,
      "weeklyGain": null,
      "functionZh": "微软官方的 Windows 效率工具集，含窗口管理、批量改名、取色等一堆小工具。",
      "reasonZh": "14 万星，12 月 18 日仍有提交，微软官方维护。功能多但不必全开，按需启用单个模块更稳；个别新模块成熟度不一，重要电脑上先小范围试。",
      "audience": "Windows 办公用户和想提升桌面效率的人"
    },
    {
      "name": "Stirling-Tools/Stirling-PDF",
      "url": "https://github.com/Stirling-Tools/Stirling-PDF",
      "stars": 99325,
      "weeklyGain": null,
      "functionZh": "功能很全的 PDF 工具，可自托管，在任何设备上编辑、合并、转换 PDF。",
      "reasonZh": "近 10 万星，12 月 19 日仍有提交，维护活跃；自托管意味着合同、证件类 PDF 不用传到第三方网站。自托管需要自己维护更新和备份，只用在线版则注意文件隐私。",
      "audience": "常处理 PDF 又在意文件隐私的办公用户"
    },
    {
      "name": "karakeep-app/karakeep",
      "url": "https://github.com/karakeep-app/karakeep",
      "stars": 31334,
      "weeklyGain": null,
      "functionZh": "可自托管的收藏工具，链接、笔记、图片都能存，带 AI 自动打标签和全文搜索。",
      "reasonZh": "3.1 万星，12 月 14 日仍有提交；对刷到好帖随手收藏、之后要检索复用的人很对症。AI 标签需要接模型服务，自托管要自己管数据备份，别把唯一副本只放一处。",
      "audience": "做对标收藏、资料囤积又怕找不到的人"
    },
    {
      "name": "louislam/uptime-kuma",
      "url": "https://github.com/louislam/uptime-kuma",
      "stars": 95758,
      "weeklyGain": null,
      "functionZh": "自托管的网站和服务可用性监控工具，带好看的状态页和多渠道告警。",
      "reasonZh": "9.5 万星，12 月 18 日仍有提交，维护活跃；自己有看板、博客或小服务的人，挂了能第一时间收到通知。监控本身也要跑在一台常开的机器上，别和被监控服务放同一处。",
      "audience": "有个人网站、看板或自托管服务要盯着的人"
    },
    {
      "name": "hoppscotch/hoppscotch",
      "url": "https://github.com/hoppscotch/hoppscotch",
      "stars": 81184,
      "weeklyGain": null,
      "functionZh": "开源的 API 开发工具，Postman 的开源替代，有网页、桌面和命令行版。",
      "reasonZh": "8.1 万星，最近提交在 11 月 27 日，维护节奏比本期其他项目慢一些但仍在更新。调试接口时轻量好用，涉及密钥的请求注意别同步到不信任的云端。",
      "audience": "做开发、需要频繁调试接口的人"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-18 08:01:14 北京时间",
  "publishedAtIso": "2026-12-18T00:01:14Z",
  "growthWindow": "2026.12.08—2026.12.13（OpenGithubs 周榜实际统计区间，最新一期周榜）；星数为 2026-12-18 核实值，周增为该周榜口径。",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/f4e8c42cb2564d5b0382608f1394129e6a4bf2d8/README.md",
  "rising": [
    {
      "name": "tiann/iDroid",
      "url": "https://github.com/tiann/iDroid",
      "stars": 15485,
      "weeklyGain": 5180,
      "functionZh": "在安卓设备上运行 iOS 应用的虚拟机类项目，口号是打开一个应用就进入 iOS。",
      "reasonZh": "周榜第 3 名、一周涨 5180 星，12 月 17 日仍有提交，热度与维护都在。项目 12 月 9 日才开源、非常新，兼容性和稳定性未经长期验证，开放问题很多，只适合尝鲜测试，不要指望日常替代真机。",
      "audience": "喜欢折腾双系统、想在安卓上体验 iOS 应用的极客用户"
    },
    {
      "name": "mxhm11cr/WSM",
      "url": "https://github.com/mxhm11cr/WSM",
      "stars": 7701,
      "weeklyGain": 3554,
      "functionZh": "在 Windows 上以独立窗口运行 Mac 应用，带 Xcode、iOS 模拟器、USB 设备转发和桌面集成。",
      "reasonZh": "周榜第 6 名、一周涨 3554 星，12 月 14 日发布了 0.2.8 版，维护活跃。项目同样很新，macOS 27 支持仍是实验性质，且涉及苹果系统与软件的授权边界，务必只从官方仓库下载、先小范围测试。",
      "audience": "Windows 用户里需要跑 Mac 应用或做 iOS 开发调试的人"
    },
    {
      "name": "heydamir/unslop",
      "url": "https://github.com/heydamir/unslop",
      "stars": 31304,
      "weeklyGain": 2967,
      "functionZh": "一个 Claude 技能，把 AI 味很重的界面改造成有设计感的界面。",
      "reasonZh": "周榜第 7 名、一周涨 2967 星，12 月 11 日仍有提交。对做自媒体页面、小工具界面的人很对症，专治一眼 AI 的排版。效果取决于模型与提示词，改完仍要人工检查可用性和品牌一致性，不要盲目全量套用。",
      "audience": "用 AI 做网页和工具界面、想去掉模板感的创作者与开发者"
    },
    {
      "name": "mksglu/context-mode",
      "url": "https://github.com/mksglu/context-mode",
      "stars": 42124,
      "weeklyGain": 2853,
      "functionZh": "本地插件，把工具输出挡在编程智能体的上下文窗口之外，用沙箱和 SQLite 全文检索按需取用。",
      "reasonZh": "周榜第 8 名、一周涨 2853 星，12 月 17 日仍有提交，支持 Claude Code、Codex 等多款智能体且零遥测。长任务里能明显省上下文，但属于改智能体工作流的工具，装之前先看清它改了哪些钩子配置，出问题要能卸载还原。",
      "audience": "重度使用编程智能体、常被上下文爆满困扰的开发者"
    },
    {
      "name": "zhouxiaoka/autoclip",
      "url": "https://github.com/zhouxiaoka/autoclip",
      "stars": 24437,
      "weeklyGain": 1628,
      "functionZh": "本地优先的 AI 视频剪辑桌面工具，把播客、访谈、课程等长视频自动剪成短视频并生成字幕、封面和发布文案。",
      "reasonZh": "周榜第 13 名、一周涨 1628 星，12 月 17 日仍有提交，适配抖音、小红书等竖屏平台，对做自媒体的人直接有用。自动选段和文案质量仍需人工把关，本地跑模型对电脑配置有要求，商用素材注意版权。",
      "audience": "做短视频切片、课程和访谈二创的自媒体创作者"
    }
  ],
  "established": [
    {
      "name": "yt-dlp/yt-dlp",
      "url": "https://github.com/yt-dlp/yt-dlp",
      "stars": 216295,
      "weeklyGain": null,
      "functionZh": "功能丰富的命令行音视频下载工具，支持大量站点。",
      "reasonZh": "21 万星的老牌工具，12 月 17 日仍有提交，维护非常活跃。只下载自己有权保存的内容，注意各平台条款与版权；命令行上手需要一点学习成本。",
      "audience": "需要保存公开课程、播客等音视频素材的用户与创作者"
    },
    {
      "name": "excalidraw/excalidraw",
      "url": "https://github.com/excalidraw/excalidraw",
      "stars": 137595,
      "weeklyGain": null,
      "functionZh": "手绘风格的虚拟白板，用来快速画流程图和示意图。",
      "reasonZh": "13 万星，12 月 17 日仍有提交，画图门槛低、分享方便，适合给文章和方案配示意图。复杂工程图不是它的强项，协作与云端功能以官方服务条款为准。",
      "audience": "写作者、产品经理和需要快速画图沟通的人"
    },
    {
      "name": "laurent22/joplin",
      "url": "https://github.com/laurent22/joplin",
      "stars": 57675,
      "weeklyGain": null,
      "functionZh": "注重隐私的跨平台笔记应用，支持多端同步和网页剪藏。",
      "reasonZh": "5.7 万星，12 月 17 日仍有提交，Windows、Mac、Linux、安卓、iOS 全覆盖，可自选同步方式。同步配置需要自己动手，迁移前先备份原有笔记。",
      "audience": "想要开源笔记、重视数据自主权的用户"
    },
    {
      "name": "photoprism/photoprism",
      "url": "https://github.com/photoprism/photoprism",
      "stars": 40554,
      "weeklyGain": null,
      "functionZh": "带 AI 识别的自托管照片管理应用，可按人物、地点等整理照片。",
      "reasonZh": "4 万星，12 月 17 日仍有提交，适合把海量老照片和素材图自建图库管理。需要自己部署服务器或 NAS，首次索引耗时，重要照片务必另做备份。",
      "audience": "照片素材多、想自建私有图库的创作者和家庭用户"
    },
    {
      "name": "bitwarden/clients",
      "url": "https://github.com/bitwarden/clients",
      "stars": 14457,
      "weeklyGain": null,
      "functionZh": "Bitwarden 密码管理器的客户端应用，含浏览器扩展、桌面端和命令行。",
      "reasonZh": "1.4 万星，12 月 17 日仍有提交，成熟度高、跨平台齐全，是管好一堆自媒体账号密码的稳妥选择。主密码一旦丢失很难找回，务必妥善保管并开启双重验证。",
      "audience": "账号多、需要统一管理密码的个人和小团队"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-16 08:05:09 北京时间",
  "publishedAtIso": "2026-12-16T00:05:09Z",
  "growthWindow": "2026.12.08—2026.12.13（OpenGithubs 周榜实际统计区间）；Rusty Teams 参考 2026.12.16 GitHub Trending 日榜，无可靠周增口径填 null。",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/f4e8c42cb2564d5b0382608f1394129e6a4bf2d8/README.md",
  "rising": [
    {
      "name": "HKUDS/Game-Anything",
      "url": "https://github.com/HKUDS/Game-Anything",
      "stars": 7758,
      "weeklyGain": 4160,
      "functionZh": "把学习主题转成可交互游戏，提供现成示例、游戏创建工具及面向代理的检查流程。",
      "reasonZh": "适合用可玩的规则演示算法、音乐等概念；12 月 15 日仍维护，近期版本为 0.1.3。生成内容和教学设计仍需教师或作者核对，AI 模型及素材服务可能需要额外配置与费用，不保证学习效果。",
      "audience": "教师、课程创作者、互动教学与游戏原型开发者"
    },
    {
      "name": "andrewyng/openworker",
      "url": "https://github.com/andrewyng/openworker",
      "stars": 23644,
      "weeklyGain": 2605,
      "functionZh": "桌面 AI 助手及代理 harness SDK，可连接本地或云端模型，辅助研究、写作、整理文件和代码审查。",
      "reasonZh": "适合试作跨工具办公助手；12 月 15 日仍维护会话和记忆接口。桌面应用处于公开测试，Windows 构建尚未完成代码签名；使用前应核对下载来源、模型费用及工具权限，重要操作保留人工审批。",
      "audience": "办公自动化用户、代理应用开发者、自托管爱好者"
    },
    {
      "name": "openai/mcpfs",
      "url": "https://github.com/openai/mcpfs",
      "stars": 3998,
      "weeklyGain": 1325,
      "functionZh": "把 MCP 资源和技能映射为只读文件系统，并把服务器工具提供为命令行入口，支持 Linux FUSE 和虚拟机 virtio-fs。",
      "reasonZh": "适合研究如何用普通 Unix 工具访问 MCP；当前主分支最新提交为 12 月 1 日，近期仍有问题讨论。README 明确它是开发者演示、尚未适合生产，只应连接可信服务器；只读挂载不代表调用的工具没有副作用。",
      "audience": "Linux 开发者、MCP 集成作者、代理运行环境研究者"
    },
    {
      "name": "trycua/cua",
      "url": "https://github.com/trycua/cua",
      "stars": 35911,
      "weeklyGain": 1241,
      "functionZh": "提供桌面自动化 Driver、用于本地虚拟机的 Lume、计算机操作评测工具及可共享桌面的 Spaces。",
      "reasonZh": "适合为代理准备独立桌面并评测界面操作；12 月 15 日仍有维护和 Driver 发布。不同组件支持的平台不同，Spaces 应用有独立许可与商业条件；需要审慎授权桌面和已登录会话，不能保证所有应用可后台操作。",
      "audience": "桌面自动化开发者、代理评测人员、拥有多台设备的进阶用户"
    },
    {
      "name": "danieldaeschle/rusty-teams",
      "url": "https://github.com/danieldaeschle/rusty-teams",
      "stars": 1848,
      "weeklyGain": null,
      "functionZh": "使用 Rust 构建的第三方 Teams 客户端，提供聊天、频道、文件、通话、日历与本地搜索等功能。",
      "reasonZh": "入选本次 Trending 日榜，12 月 15 日仍有提交和 nightly 发布。并非 Microsoft 官方客户端，依赖的网页 API 可能变化；使用工作账号前需核对组织政策、兼容性与预览版风险，不保证所有租户或会议功能可用。",
      "audience": "希望尝试原生界面的 Teams 用户、Rust 桌面开发者"
    }
  ],
  "established": [
    {
      "name": "flameshot-org/flameshot",
      "url": "https://github.com/flameshot-org/flameshot",
      "stars": 31916,
      "weeklyGain": null,
      "functionZh": "跨平台截图工具，可在截取画面时进行标记和编辑，方便制作问题反馈与说明图片。",
      "reasonZh": "适合快速圈注界面问题或整理教程；12 月 14 日仍有维护提交。屏幕录制权限、Wayland 及缩放设置可能影响表现，近期仍有相关反馈；分享前需检查画面中的账号和私人信息。",
      "audience": "办公用户、教师、需要频繁截图说明的测试人员"
    },
    {
      "name": "WinMerge/winmerge",
      "url": "https://github.com/WinMerge/winmerge",
      "stars": 9503,
      "weeklyGain": null,
      "functionZh": "Windows 文件和文件夹对比合并工具，可并排显示文本差异、筛选目录差异并选择性应用修改。",
      "reasonZh": "适合核对配置、文档或备份目录的变化；12 月 15 日仍有维护提交。忽略空白或大小写等设置会影响对比结果，应用合并前应保存备份；压缩包对比需要相应组件。",
      "audience": "Windows 用户、资料整理人员、开发与运维人员"
    },
    {
      "name": "giuspen/cherrytree",
      "url": "https://github.com/giuspen/cherrytree",
      "stars": 4026,
      "weeklyGain": null,
      "functionZh": "分层笔记软件，支持富文本、代码高亮、图片、表格、附件及节点间链接，并可导出多种格式。",
      "reasonZh": "适合把研究资料和操作手册按树状结构组织；12 月 15 日仍有维护提交。重要笔记应定期备份，近期有 1.7.4 的 PDF 导出问题反馈，导出后需检查；不要随意执行来源不明的笔记代码块。",
      "audience": "学习笔记用户、研究人员、整理知识库和工作手册的人"
    },
    {
      "name": "super-productivity/super-productivity",
      "url": "https://github.com/super-productivity/super-productivity",
      "stars": 24655,
      "weeklyGain": null,
      "functionZh": "离线优先的个人待办、日程和工时工具，结合任务拆分、专注计时、时间表与可选问题追踪集成。",
      "reasonZh": "适合把每日计划和实际用时放在一起复盘；12 月 15 日仍有提交，近期版本为 20.3.2。主要面向个人工作而非团队管理，跨设备同步和外部服务需另行配置，重要记录应导出备份。",
      "audience": "个人效率用户、自由职业者、需要记录任务工时的开发者"
    },
    {
      "name": "junegunn/fzf",
      "url": "https://github.com/junegunn/fzf",
      "stars": 84904,
      "weeklyGain": null,
      "functionZh": "通用命令行模糊查找器，可交互筛选文件、命令历史或任意文本列表，并组合成终端菜单和工作流。",
      "reasonZh": "适合减少终端里查找与选择项目的重复输入；12 月 14 日仍有维护提交。它筛选的是提供给它的数据，搜索范围和预览行为取决于配置；绑定执行命令时应先检查输入与操作效果。",
      "audience": "命令行用户、脚本作者、需要快速筛选文本或文件的开发者"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-14 08:01:11 北京时间",
  "publishedAtIso": "2026-12-14T00:01:11Z",
  "growthWindow": "OpenGithubs 最新可用周榜统计区间为 2026.12.01—2026.12.06；本期新热度候选参考 2026.12.14 GitHub Trending 日榜。无可靠明确周增口径，weeklyGain 全部为 null，不把日增当作周增。",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "DietrichGebert/ponytail",
      "url": "https://github.com/DietrichGebert/ponytail",
      "stars": 211913,
      "weeklyGain": null,
      "functionZh": "为编程代理提供偏向简化实现、复用现有能力的技能，以及代码审查、全仓审计和任务到 PR 的工作流。",
      "reasonZh": "适合减少代理生成的不必要代码；12 月发布了 5.4.0，之后仍维护工作记录界面。项目自述的节省比例来自特定基准，不保证你的任务同样受益；启用技能后仍需检查实现和测试。",
      "audience": "编程代理用户、代码审查者、希望控制项目复杂度的开发者"
    },
    {
      "name": "AlexsJones/llmfit",
      "url": "https://github.com/AlexsJones/llmfit",
      "stars": 40172,
      "weeklyGain": null,
      "functionZh": "检测 CPU、内存、GPU 和显存，估算不同本地模型与量化方案的适配情况，提供终端、网页和 API 界面。",
      "reasonZh": "适合升级硬件或下载大模型前先评估现有设备；12 月 13 日发布了 1.1.24。显存占用和速度估计不等于实测保证，应结合上下文长度与运行后端测试；也提供本机基准功能。",
      "audience": "本地 AI 入门用户、准备选购硬件的人、模型部署人员"
    },
    {
      "name": "NousResearch/hermes-agent",
      "url": "https://github.com/NousResearch/hermes-agent",
      "stars": 271649,
      "weeklyGain": null,
      "functionZh": "提供终端、聊天平台入口、会话检索、记忆及技能管理的 AI 代理，可在本机或服务器运行，并支持定时工作。",
      "reasonZh": "适合试验跨会话助手与自托管工作流；12 月仍有桌面维护，最新发布列表含 canary 预览版。需配置模型和工具权限，模型与服务器可能收费；记忆和自动生成技能应定期检查，预览版与稳定版需区分。",
      "audience": "自托管爱好者、代理应用开发者、多端助手用户"
    },
    {
      "name": "MervinPraison/PraisonAI",
      "url": "https://github.com/MervinPraison/PraisonAI",
      "stars": 10277,
      "weeklyGain": null,
      "functionZh": "Python 代理框架及配套 Bot、Code、MCP、Train 组件，用于组织工具、记忆、团队和工作流，可连接本地或云端模型。",
      "reasonZh": "适合从单个助手逐步搭建工作流；12 月 13 日仍增加网关审批命令。离线运行需要预先准备本地模型和依赖，部分 Private AI 功能仍在早期访问阶段；不能把框架宣传当作合规或质量保证。",
      "audience": "Python 开发者、自托管助手作者、代理工作流学习者"
    },
    {
      "name": "abhinavxd/libredesk",
      "url": "https://github.com/abhinavxd/libredesk",
      "stars": 4174,
      "weeklyGain": null,
      "functionZh": "可自托管的客服工作台，将邮件、网页即时聊天和 WhatsApp 会话放入共享收件箱，提供分派、知识库与统计。",
      "reasonZh": "适合团队集中处理客户请求；12 月 13 日仍修正发信格式及客户字段转义。单二进制不代表没有依赖，部署仍需数据库等服务；邮件、WhatsApp 和 AI 功能要另配账号、权限与可能的费用。",
      "audience": "小型客服团队、跨境业务运营、自托管服务维护者"
    }
  ],
  "established": [
    {
      "name": "sandboxie-plus/Sandboxie",
      "url": "https://github.com/sandboxie-plus/Sandboxie",
      "stars": 20287,
      "weeklyGain": null,
      "functionZh": "Windows 应用沙箱，通过隔离运行环境限制程序对文件、注册表等资源的直接影响，可创建多个独立沙箱。",
      "reasonZh": "适合在独立环境中试用软件；12 月 13 日仍维护套接字路径处理。沙箱不能保证拦住所有威胁，也不替代备份；Plus 与 Classic 的许可和功能条件不同，使用前需核对系统及条款。",
      "audience": "Windows 进阶用户、软件测试人员、希望隔离应用环境的人"
    },
    {
      "name": "bleachbit/bleachbit",
      "url": "https://github.com/bleachbit/bleachbit",
      "stars": 7772,
      "weeklyGain": null,
      "functionZh": "清理可选择的文件以释放磁盘空间并减少残留资料，提供预览和命令行入口。",
      "reasonZh": "适合先查看可清理内容再决定删除；12 月仍修正 Windows 证书验证，发布列表含 6.0.7 预览版。清理可能移除登录状态或应用数据，应先预览并保留重要资料，普通用户宜区分稳定版与预览版。",
      "audience": "磁盘空间紧张的用户、需要清理应用残留的维护人员"
    },
    {
      "name": "schollz/croc",
      "url": "https://github.com/schollz/croc",
      "stars": 41151,
      "weeklyGain": null,
      "functionZh": "用短代码在两台设备间传输文件或文件夹，提供端到端加密、断点续传及直连和中继回退方式。",
      "reasonZh": "适合跨平台临时传文件，不必自行开放端口；12 月 13 日仍修正 IPv6 地址处理。应通过可信渠道交换传输代码并核对接收对象，网络和中继可用性仍会影响速度。",
      "audience": "跨设备办公用户、远程协作人员、命令行用户"
    },
    {
      "name": "mifi/lossless-cut",
      "url": "https://github.com/mifi/lossless-cut",
      "stars": 47044,
      "weeklyGain": null,
      "functionZh": "基于 FFmpeg 的跨平台音视频工具，主要通过不重新编码的方式裁切、拼接兼容片段、抽取轨道和更换封装。",
      "reasonZh": "适合快速粗剪相机、无人机或录屏素材；12 月仍有依赖维护，发布列表含 3.70.3 预览版。无损裁切受编码关键帧等条件限制，不是所有素材都能任意帧精确切割；导出后需检查声画与边界。",
      "audience": "视频创作者、摄影用户、需要快速整理大体积素材的人"
    },
    {
      "name": "wwmm/easyeffects",
      "url": "https://github.com/wwmm/easyeffects",
      "stars": 10609,
      "weeklyGain": null,
      "functionZh": "面向 PipeWire 音频环境的效果处理工具，提供均衡、压缩、降噪、回声消除等可排序的效果链。",
      "reasonZh": "适合调整 Linux 的播放或麦克风声音；12 月 13 日仍更新翻译，近期有音频流停止后崩溃反馈。效果依赖插件和系统配置，先低音量测试；README 明确提示 easyeffects.org 并非维护者网站，应从仓库列出的渠道获取。",
      "audience": "Linux 桌面用户、语音通话用户、音频效果爱好者"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-11 08:05:54 北京时间",
  "publishedAtIso": "2026-12-11T00:05:54Z",
  "growthWindow": "OpenGithubs 最新可用周榜统计区间为 2026.12.01—2026.12.06；本期新热度候选参考 2026.12.11 GitHub Trending 日榜。未取得可靠明确周增口径，weeklyGain 全部为 null，不把日增当作周增。",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "langbot-app/LangBot",
      "url": "https://github.com/langbot-app/LangBot",
      "stars": 21725,
      "weeklyGain": null,
      "functionZh": "把 AI 助手接入聊天平台，结合知识库、可视化工作流和插件处理群内问答、团队文档检索及常见请求。",
      "reasonZh": "适合在既有聊天入口提供资料查询；12 月 10 日仍修正插件运行时协调问题。不同平台需分别配置账号和权限，模型服务可能收费；自动回复需人工抽查，敏感聊天资料应控制访问。",
      "audience": "社群运营、客服团队、企业内部知识库维护者"
    },
    {
      "name": "hindsightai/hindsight",
      "url": "https://github.com/hindsightai/hindsight",
      "stars": 69639,
      "weeklyGain": null,
      "functionZh": "为代理提供长期记忆服务，通过 retain、recall、reflect 保存资料、检索相关记忆并基于记忆生成分析，可经 SDK、API 或 MCP 接入。",
      "reasonZh": "适合需要跨会话保留线索的助手；近期发布了 1.3.2。记忆抽取和推理依赖模型，仍可能误记或误检索；上线前应设计访问、删除与备份策略，并评估模型和存储费用。",
      "audience": "代理应用开发者、长期知识助手与客服系统维护者"
    },
    {
      "name": "zed-industries/gpui",
      "url": "https://github.com/zed-industries/gpui",
      "stars": 4509,
      "weeklyGain": null,
      "functionZh": "使用 Rust 构建 GPU 加速界面的框架，提供布局、样式、状态与事件处理，支持桌面及 WebAssembly。",
      "reasonZh": "适合试作原生界面或研究 Zed 的界面技术；12 月 10 日仍维护平台渲染行为。目前未到 1.0，API 可能不兼容更新，Rust 版本跟随最新稳定版；不应直接把设计帧率当作所有设备的实测保证。",
      "audience": "Rust 开发者、桌面应用作者、界面框架学习者"
    },
    {
      "name": "koala73/worldmonitor",
      "url": "https://github.com/koala73/worldmonitor",
      "stars": 92265,
      "weeklyGain": null,
      "functionZh": "把新闻、地缘事件和基础设施等信息汇聚到地图与看板，提供网页、桌面、终端及 API 接入方式。",
      "reasonZh": "适合建立跨地区事件的观察入口；12 月 10 日仍维护摘要与提醒功能。聚合结果和 AI 摘要需回到原始来源核实，数据可能延迟；部分数据源需要凭据，自托管还需遵守 AGPL 条款。",
      "audience": "国际新闻读者、跨境业务研究人员、地图与数据看板爱好者"
    },
    {
      "name": "MiniMax-AI/minimax-code",
      "url": "https://github.com/MiniMax-AI/minimax-code",
      "stars": 2982,
      "weeklyGain": null,
      "functionZh": "提供终端编程代理、无界面 CLI、TypeScript/Python SDK 与 ACP 接口，可连接 MiniMax 账号或兼容模型 API。",
      "reasonZh": "适合把编程代理接入终端、编辑器和自动化流程；近期版本为 0.8.5，12 月仍有维护提交。Bunny 协调器仍属预览；模型需要额度或 API 配置，代码变更仍应测试审查，不能照搬项目自述的性能结论。",
      "audience": "编程代理用户、开发工具作者、需要 CLI 自动化的软件团队"
    }
  ],
  "established": [
    {
      "name": "doublecmd/doublecmd",
      "url": "https://github.com/doublecmd/doublecmd",
      "stars": 4922,
      "weeklyGain": null,
      "functionZh": "跨平台双栏文件管理器，可并排或上下显示两个目录，方便在目录间浏览与整理文件。",
      "reasonZh": "适合需要频繁对照目录、复制和移动文件的用户；12 月 10 日仍维护主线程文件操作。平台支持和插件兼容性需先核对，批量移动或删除前应确认目标并备份重要资料。",
      "audience": "多目录办公用户、资料整理人员、偏好双栏操作的用户"
    },
    {
      "name": "metabrainz/picard",
      "url": "https://github.com/metabrainz/picard",
      "stars": 5439,
      "weeklyGain": null,
      "functionZh": "MusicBrainz 官方音乐标签工具，通过专辑资料和音频指纹识别文件，整理标签、封面及文件命名。",
      "reasonZh": "适合修整本地音乐库的缺失或混乱信息；12 月发布了 3.0.6，之后仍有翻译维护。社区资料和自动匹配并非总正确，保存前应核对版本、曲序和专辑，先保留原文件备份。",
      "audience": "本地音乐收藏者、需要整理音频元数据的用户"
    },
    {
      "name": "strawberrymusicplayer/strawberry",
      "url": "https://github.com/strawberrymusicplayer/strawberry",
      "stars": 4135,
      "weeklyGain": null,
      "functionZh": "桌面音乐播放器与曲库管理器，支持多种音频格式、播放列表和本地音乐整理。",
      "reasonZh": "适合专注管理自己的音乐收藏；12 月 10 日仍修正桌面提示显示。源码为 GPL 自由软件，但官方 Windows 和 macOS 新版安装包当前仅向赞助者提供；Flatpak 并非项目自行维护，选择安装渠道前需核对。",
      "audience": "本地音乐用户、音频收藏者、Linux 桌面用户"
    },
    {
      "name": "pbek/QOwnNotes",
      "url": "https://github.com/pbek/QOwnNotes",
      "stars": 5995,
      "weeklyGain": null,
      "functionZh": "使用纯文本 Markdown 保存笔记和待办，提供桌面编辑与搜索，并可配合 Nextcloud、ownCloud 或其他文件同步工具。",
      "reasonZh": "适合希望笔记长期可读、便于迁移的用户；12 月 10 日发布了 26.12.7，并继续完善笔记嵌入。跨设备同步需另行配置服务，冲突与资料备份仍需自行管理。",
      "audience": "个人知识整理者、Markdown 用户、使用自托管笔记的团队"
    },
    {
      "name": "OpenRCT2/OpenRCT2",
      "url": "https://github.com/OpenRCT2/OpenRCT2",
      "stars": 16676,
      "weeklyGain": null,
      "functionZh": "对《过山车大亨 2》的开源重新实现，支持游乐园建设经营、情景挑战、沙盒及合作多人游戏。",
      "reasonZh": "适合在现代电脑重温经营模拟并共同设计乐园；12 月发布了 0.5.8，之后仍有维护提交。游玩需要合法取得原版 RCT2 数据文件，开源引擎不附送原游戏素材；稳定版与开发版应区分。",
      "audience": "经营模拟玩家、游乐园设计爱好者、经典游戏社区"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-12-09 00:25:36 北京时间",
  "publishedAtIso": "2026-12-08T16:25:36Z",
  "growthWindow": "2026.12.01—2026.12.06（OpenGithubs 周榜实际统计区间）；另参考发布前可访问的 GitHub Trending 日榜，日榜候选无可靠周增口径时填 null。",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/8ac163eaac3d64e49653a18341655d612ee52c4f/README.md",
  "rising": [
    {
      "name": "tailscale/tailcat",
      "url": "https://github.com/tailscale/tailcat",
      "stars": 12319,
      "weeklyGain": 1939,
      "functionZh": "类似 netcat 的命令行工具和 Go 库，通过 WireGuard 加密连接两台设备，支持 NAT 穿透及必要时的 DERP 中继。",
      "reasonZh": "适合临时传输文本、文件或连接自己的设备；12 月初仍有维护提交。无需 Tailscale 账号，但连接地址需通过可信渠道交换；公共中继有限速，浏览器演示目前只经中继传输。",
      "audience": "跨设备用户、运维与网络工具开发者"
    },
    {
      "name": "ahujasid/mcp-for-blender",
      "url": "https://github.com/ahujasid/mcp-for-blender",
      "stars": 37892,
      "weeklyGain": 1622,
      "functionZh": "以 MCP 把 AI 客户端连接到 Blender，辅助建模、创建和修改三维场景。",
      "reasonZh": "适合用自然语言试作场景，再在 Blender 中精修；12 月 8 日仍维护外部模型服务接口。属于第三方集成，非 Blender 官方产品；自动操作应先保存工程，外部生成服务可能另收费。",
      "audience": "三维设计学习者、独立创作者、Blender 用户"
    },
    {
      "name": "nexu-io/opengame",
      "url": "https://github.com/nexu-io/opengame",
      "stars": 6229,
      "weeklyGain": 3428,
      "functionZh": "为编程代理提供游戏工作室、可编辑模板及游戏制作与测试流程，支持从模板改造可玩原型。",
      "reasonZh": "适合快速试验玩法与美术方向；12 月 8 日仍把模板更新为可编辑源码。需 Node.js、代理及相关模型配置，素材和平台发布条件需逐项核对；README 的收益口号不代表收入保证。",
      "audience": "独立游戏开发者、游戏原型设计者、编程代理用户"
    },
    {
      "name": "ChromeDevTools/chrome-devtools-mcp",
      "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
      "stars": 62097,
      "weeklyGain": null,
      "functionZh": "让编程代理通过 MCP 或 CLI 检查与控制 Chrome，读取网络和控制台信息、截图，并记录性能轨迹。",
      "reasonZh": "入选本次查看的 Trending 日榜，适合把网页故障定位与性能分析接入代理；12 月仍有维护提交。会向客户端暴露浏览器内容，默认启用独立使用统计，可关闭；需使用兼容 Chrome 并谨慎处理私人页面。",
      "audience": "网页开发者、测试人员、需要浏览器调试的代理用户"
    },
    {
      "name": "magnitudedev/magnitude",
      "url": "https://github.com/magnitudedev/magnitude",
      "stars": 12720,
      "weeklyGain": null,
      "functionZh": "把支持的本地模型分布到 GPU、内存和 SSD，提供桌面、CLI 及兼容 OpenAI 的接口以连接现有代理。",
      "reasonZh": "入选本次查看的 Trending 日榜，适合探索现有电脑能运行的模型；12 月 8 日仍有发布与提交。性能取决于模型、内存和 SSD，近期仍有 Windows 启动与 AMD 加载问题反馈，不保证所有设备开箱可用。",
      "audience": "本地 AI 爱好者、希望评估现有硬件的开发者"
    }
  ],
  "established": [
    {
      "name": "xournalpp/xournalpp",
      "url": "https://github.com/xournalpp/xournalpp",
      "stars": 15784,
      "weeklyGain": null,
      "functionZh": "支持压感笔的手写笔记软件，可在 PDF 上批注、添加文字和图形，并导出 PDF、SVG 或 PNG。",
      "reasonZh": "适合读资料、做课堂笔记和手写推导；12 月 8 日仍有提交与多标签功能讨论。LaTeX 需要额外安装，手写体验取决于设备驱动；长期资料应保留原稿并备份。",
      "audience": "学生、教师、使用数位笔批注文档的用户"
    },
    {
      "name": "gramps-project/gramps",
      "url": "https://github.com/gramps-project/gramps",
      "stars": 3226,
      "weeklyGain": null,
      "functionZh": "家谱研究软件，面向爱好者与研究者整理家庭历史，并可通过可选组件生成图表及地理视图。",
      "reasonZh": "适合逐步记录家族资料和研究线索；当前默认分支最新提交为 10 月 27 日，12 月仍有翻译及姓名比较问题活动。地图和部分图表依赖额外组件，公开家谱前应核对在世成员的隐私授权。",
      "audience": "家谱爱好者、家庭历史整理者、谱系研究者"
    },
    {
      "name": "wger-project/wger",
      "url": "https://github.com/wger-project/wger",
      "stars": 7377,
      "weeklyGain": null,
      "functionZh": "可自托管的健身管理工具，记录训练计划、体重、饮食和进度照片，并提供动作资料与 API。",
      "reasonZh": "适合集中维护长期训练记录；11 月底仍有代码提交，12 月继续讨论 API 改进。自托管需要维护服务和备份，营养数据与训练计划需自行核对，不能替代个体化专业指导。",
      "audience": "健身记录用户、教练、愿意自托管的个人或小型团队"
    },
    {
      "name": "f4exb/sdrangel",
      "url": "https://github.com/f4exb/sdrangel",
      "stars": 4215,
      "weeklyGain": null,
      "functionZh": "基于 Qt 与 OpenGL 的软件无线电及信号分析前端，可连接支持的 SDR 硬件，并有配套远程控制工具。",
      "reasonZh": "适合学习信号处理并观察自己的接收设备；12 月 7 日发布了 8.3.0，之后仍有维护提交。需要兼容硬件和驱动，使用前应核对设备支持与当地无线电使用要求。",
      "audience": "无线电爱好者、信号处理学习者、SDR 实验用户"
    },
    {
      "name": "KiCad/kicad-source-mirror",
      "url": "https://github.com/KiCad/kicad-source-mirror",
      "stars": 3235,
      "weeklyGain": null,
      "functionZh": "KiCad 的 GitHub 源码镜像，包含原理图、PCB 编辑、Gerber 查看及三维查看等电子设计工具。",
      "reasonZh": "适合设计和检查自制电路板；镜像在 12 月 8 日仍同步提交，近期版本为 10.0.8。主开发与协作入口在 GitLab，普通用户宜从官网获取安装包；设计仍需电气和制造规则检查。",
      "audience": "电子爱好者、硬件工程师、电路设计学习者"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-30 08:00:24 北京时间",
  "publishedAtIso": "2026-11-30T00:00:24Z",
  "growthWindow": "OpenGithubs 最新可用周榜区间为 2026.11.18—2026.11.23；本期新候选参考 2026.11.30 GitHub Trending 的 Rust、C++、Go 日榜。未取得可靠明确周增口径，weeklyGain 全部为 null，不将日增冒充周增。",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "t8y2/dbx",
      "url": "https://github.com/t8y2/dbx",
      "stars": 31838,
      "weeklyGain": null,
      "functionZh": "统一管理多种数据库的客户端，提供桌面、Docker、CLI，以及 SQL 编辑、AI 助手和 MCP 接口。",
      "reasonZh": "入选 Rust 日榜，适合减少在多种数据库工具间切换；11 月 29 日仍修正 MCP 工具定义并发布测试版。AI 生成的 SQL 需人工复核，生产连接应限制权限，测试版不宜直接替换稳定环境。",
      "audience": "数据库开发者、数据分析人员和运维人员"
    },
    {
      "name": "incoai/splash",
      "url": "https://github.com/incoai/splash",
      "stars": 3056,
      "weeklyGain": null,
      "functionZh": "面向 Apple silicon 的本地模型推理引擎，提供聊天页面以及兼容 OpenAI、Anthropic 的接口，可连接支持的编程代理。",
      "reasonZh": "入选 C++ 日榜，适合在一台 Mac 上复用本地模型服务；11 月 28 日发布了 1.7.4。README 要求 M3 或更新芯片、macOS 26.4 或更新系统，模型还需足够内存和存储；性能随模型与设备变化。",
      "audience": "具备兼容 Mac 的本地 AI 用户、应用开发者"
    },
    {
      "name": "Tencent/LoopForge",
      "url": "https://github.com/Tencent/LoopForge",
      "stars": 6177,
      "weeklyGain": null,
      "functionZh": "可自托管的编程代理工作区，以 Docker 沙箱、可复用工作流、脚本和人工审批节点组织需求到 PR 的交付过程。",
      "reasonZh": "入选 Go 日榜，可把团队的交付步骤与审批过程保存下来复用；11 月 29 日仍修正交付界面，近期发布了 0.4.3。需配置运行环境、模型服务与仓库授权，自动生成代码仍需审查和测试。",
      "audience": "使用编程代理的软件团队、自托管工作流维护者"
    },
    {
      "name": "k2-fsa/sherpa-onnx",
      "url": "https://github.com/k2-fsa/sherpa-onnx",
      "stars": 16322,
      "weeklyGain": null,
      "functionZh": "提供语音识别、语音合成、说话人分离、语音活动检测等能力，支持多种桌面、移动与嵌入式平台及语言接口。",
      "reasonZh": "入选 C++ 日榜，适合在端侧构建字幕、语音交互与音频处理功能；11 月 29 日仍接入新的语音模型，近期发布了 2.0.3。需另行选择并下载适合语言和设备的模型，准确率与实时性应以实际音频测试。",
      "audience": "语音应用开发者、字幕工具作者、嵌入式开发者"
    },
    {
      "name": "janhq/jan",
      "url": "https://github.com/janhq/jan",
      "stars": 46285,
      "weeklyGain": null,
      "functionZh": "桌面 AI 助手，可下载运行本地大语言模型，也能连接云端模型服务，并向其他应用提供兼容 OpenAI 的本地接口。",
      "reasonZh": "入选 Rust 日榜，便于用图形界面管理本地模型和助手；11 月仍有桌面通知功能提交和问题讨论。本地模式需先下载模型并满足硬件需求，连接云端服务时应另行核对数据去向和费用。",
      "audience": "希望尝试本地 AI 的个人用户、需要可视化模型管理的开发者"
    }
  ],
  "established": [
    {
      "name": "cryptomator/cryptomator",
      "url": "https://github.com/cryptomator/cryptomator",
      "stars": 16624,
      "weeklyGain": null,
      "functionZh": "为同步到网盘的本地目录提供客户端加密，通过虚拟盘使用文件，并加密文件名、隐藏目录结构。",
      "reasonZh": "可在同步前保护文件内容，适合配合常用网盘使用；11 月发布了 1.19.7 并更新 Windows 挂载组件。加密不能代替备份，密码与恢复资料应妥善保存，多端同步冲突仍需留意。",
      "audience": "保存私人文档的网盘用户、跨设备办公人员"
    },
    {
      "name": "geany/geany",
      "url": "https://github.com/geany/geany",
      "stars": 3766,
      "weeklyGain": null,
      "functionZh": "轻量桌面代码编辑与开发环境，提供语法高亮、补全、符号列表、折叠和插件扩展。",
      "reasonZh": "适合编辑脚本、配置和小型程序；11 月 28 日仍补充 Go 语言类型识别。运行依赖 GTK，语言与调试体验取决于插件和外部工具，复杂工程应先核对所需能力。",
      "audience": "脚本用户、编程初学者、偏好轻量工具的开发者"
    },
    {
      "name": "Gnucash/gnucash",
      "url": "https://github.com/Gnucash/gnucash",
      "stars": 4430,
      "weeklyGain": null,
      "functionZh": "面向个人和小型企业的复式记账软件，可管理账户文件并导入 QIF 格式数据，提供多语言界面。",
      "reasonZh": "适合把收支与账户关系记录得更清楚；11 月 28 日仍修正 Windows 启动兼容问题。复式记账需要学习，导入数据应核对账户映射并备份，软件本身不替代专业财税判断。",
      "audience": "个人记账用户、小型企业经营者、会计学习者"
    },
    {
      "name": "gpodder/gpodder",
      "url": "https://github.com/gpodder/gpodder",
      "stars": 1460,
      "weeklyGain": null,
      "functionZh": "播客订阅与媒体下载管理客户端，提供 GTK 图形界面和命令行入口，可配置下载目录并扩展设备同步能力。",
      "reasonZh": "适合集中管理节目并预先下载离线收听；11 月 22 日仍修正同步数据库处理，近期继续讨论依赖与设备支持。最新正式版发布时间较早，不同平台和播放器同步功能需核对依赖及兼容性。",
      "audience": "播客听众、语言学习者、使用独立音频播放器的用户"
    },
    {
      "name": "mozilla/pdf.js",
      "url": "https://github.com/mozilla/pdf.js",
      "stars": 54205,
      "weeklyGain": null,
      "functionZh": "使用 Web 技术解析和渲染 PDF，提供浏览器查看器、在线演示，以及可集成到网页中的组件。",
      "reasonZh": "适合在浏览器查看文件或为网站加入 PDF 阅读能力；11 月 29 日仍修正跨页面拖动编辑元素的问题。现代与旧版浏览器构建需区分，复杂 PDF 的显示与交互应按实际文件验证。",
      "audience": "网页开发者、文档平台维护者、浏览器阅读用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-27 08:03:23 北京时间",
  "publishedAtIso": "2026-11-27T00:03:23Z",
  "growthWindow": "2026.11.18—2026.11.23（OpenGithubs 周榜统计区间）；2026.11.27 GitHub Trending 日榜仅作热度参考，迁址或无可靠周口径者填 null",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/24f03f1fe471049a2999c1aaf3a9c921d155381d/README.md",
  "rising": [
    {
      "name": "ccch1mneyyy/dsh-Go",
      "url": "https://github.com/ccch1mneyyy/dsh-Go",
      "stars": 32667,
      "weeklyGain": 23790,
      "functionZh": "把 DeepSeek Harness 带到手机，可在手机本机运行，也能遥控电脑上的工作会话。",
      "reasonZh": "Android 用户可把电脑任务带到移动端；11 月 25 日发布了 1.4.0，之后仍有兼容性修正。iOS 版仍在开发，需 Mac 自行编译签名；使用前应核对设备权限与连接配置。",
      "audience": "Android 用户、移动办公和多设备协作开发者"
    },
    {
      "name": "deepseek-ai/dsh-superagent-prototype",
      "url": "https://github.com/deepseek-ai/dsh-superagent-prototype",
      "stars": 24663,
      "weeklyGain": 7950,
      "functionZh": "基于 DeepSeek Harness 的研究原型，从 GitHub 等入口接收任务，为工作项建立独立会话与目录，并回传进展或 PR。",
      "reasonZh": "提供理解多会话代理工作流的参考实现。README 明确它不是官方产品、尚不适合生产；主分支仍为 10 月 31 日的发布提交，未见后续维护提交，需自行审查和补齐能力。",
      "audience": "代理系统研究者、工作流实验开发者"
    },
    {
      "name": "Minireel/HGhub",
      "url": "https://github.com/Minireel/HGhub",
      "stars": 12051,
      "weeklyGain": 3350,
      "functionZh": "通过 JavaScript 插件扩展视频浏览、搜索、播放和个人媒体库的播放器。",
      "reasonZh": "适合试验自定义媒体浏览入口；11 月 24 日发布了 0.0.5。项目不内置内容源，也不提供第三方插件；仍在早期开发，采用非商用许可，商用和插件兼容性需另行核对。",
      "audience": "个人媒体整理用户、播放器插件开发者"
    },
    {
      "name": "huami1314/GestaltX",
      "url": "https://github.com/huami1314/GestaltX",
      "stars": 9010,
      "weeklyGain": null,
      "functionZh": "面向特定 iOS 27.x 设备的 MobileGestalt 配置编辑器，提供预设、字段编辑以及写入前备份和恢复。",
      "reasonZh": "适合熟悉系统配置的用户研究设备行为；近期仍有翻译提交和问题反馈。配置标记不能补足硬件能力，已有地区修改后同步异常的反馈；应先备份并核对版本兼容。榜单使用旧仓库地址，本期保守不填周增。",
      "audience": "有备份与恢复经验的 iPhone、iPad 进阶用户"
    },
    {
      "name": "elementalsouls/Claude-BugHunter",
      "url": "https://github.com/elementalsouls/Claude-BugHunter",
      "stars": 24538,
      "weeklyGain": null,
      "functionZh": "为 Claude Code 提供安全测试技能、命令和报告模板，辅助组织授权测试的证据收集与复核流程。",
      "reasonZh": "有助于把安全检查过程和报告格式统一起来；近期仍有提交与问题反馈。需 Claude Code 环境，只适用于明确授权的测试，自动输出不能替代人工验证或保证发现漏洞。日榜热度不换算为周增。",
      "audience": "负责自有系统审计的安全团队、授权测试人员"
    }
  ],
  "established": [
    {
      "name": "borgbackup/borg",
      "url": "https://github.com/borgbackup/borg",
      "stars": 13955,
      "weeklyGain": null,
      "functionZh": "通过内容去重、压缩与可选认证加密备份文件，支持检查和恢复备份归档。",
      "reasonZh": "重复数据较多时可节省备份空间，近期仍有兼容性维护。当前主分支为 Borg2 测试版，README 明确禁止用于生产备份；实际部署应选适用的稳定版本，并保管密钥、演练恢复。",
      "audience": "个人资料备份用户、Linux 运维和自建存储管理者"
    },
    {
      "name": "OpenRA/OpenRA",
      "url": "https://github.com/OpenRA/OpenRA",
      "stars": 17842,
      "weeklyGain": null,
      "functionZh": "开放源代码即时战略游戏引擎，提供经典红色警戒、泰伯利亚黎明和沙丘 2000 风格的模组与多人对战。",
      "reasonZh": "适合重温经典玩法或学习制作地图和模组；11 月仍有升级规则维护和问题反馈。项目不由原游戏发行商背书，素材获取应遵循官方说明，试玩版与稳定版需区分。",
      "audience": "即时战略玩家、地图作者、游戏模组爱好者"
    },
    {
      "name": "OpenShot/openshot-qt",
      "url": "https://github.com/OpenShot/openshot-qt",
      "stars": 6845,
      "weeklyGain": null,
      "functionZh": "跨平台桌面视频编辑器，提供多轨剪辑、转场、标题、音频处理及关键帧动画。",
      "reasonZh": "适合把素材剪成介绍视频或课程片段；11 月发布了 4.1.1，近期仍维护测试。复杂项目应先保存备份并试导出，硬件编码等实验能力的兼容性需按平台核对。",
      "audience": "个人视频作者、教师和轻量剪辑用户"
    },
    {
      "name": "zealdocs/zeal",
      "url": "https://github.com/zealdocs/zeal",
      "stars": 12888,
      "weeklyGain": null,
      "functionZh": "可下载 Dash 格式文档集的离线文档浏览器，集中检索不同语言和工具的参考资料。",
      "reasonZh": "网络不稳定时也能查阅预先下载的文档；10 月底发布了 0.9.2，近期仍有问题反馈。主要面向 Windows 和 Linux，文档集需先下载并维护版本，离线内容可能落后于在线文档。",
      "audience": "经常查阅技术手册的开发者、离线学习用户"
    },
    {
      "name": "tropy/tropy",
      "url": "https://github.com/tropy/tropy",
      "stars": 1174,
      "weeklyGain": null,
      "functionZh": "整理、描述和检索研究照片，把照片与来源信息、项目结构关联起来，方便回查资料。",
      "reasonZh": "适合管理档案馆拍摄的材料和研究图像；11 月 26 日仍发布了测试版本。它侧重研究资料组织，不是完整图片编辑器；重要素材应另行备份，并区分稳定版和测试版。",
      "audience": "历史研究者、档案工作者、论文资料整理用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-25 08:06:04 北京时间",
  "publishedAtIso": "2026-11-25T00:06:04Z",
  "growthWindow": "2026.11.18—2026.11.23（OpenGithubs 周榜统计区间）；2026.11.25 GitHub Trending 日榜仅作热度参考，无可靠周口径者填 null",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/24f03f1fe471049a2999c1aaf3a9c921d155381d/README.md",
  "rising": [
    {
      "name": "erkamyaman/rust-anything",
      "url": "https://github.com/erkamyaman/rust-anything",
      "stars": 9202,
      "weeklyGain": 4011,
      "functionZh": "记录既有程序的行为，把应用逐步改写为 Rust，并用记录回放检查每一步改写后的结果。",
      "reasonZh": "适合探索如何分阶段迁移或优化程序；近期发布了 4.1.0。检查只能覆盖已记录的行为，未覆盖输入、性能和外部依赖仍需单独测试。",
      "audience": "软件迁移、性能优化和 Rust 学习开发者"
    },
    {
      "name": "kunkundi/crossdesk",
      "url": "https://github.com/kunkundi/crossdesk",
      "stars": 7291,
      "weeklyGain": 1896,
      "functionZh": "跨平台远程桌面工具，可通过桌面、浏览器和移动端控制电脑，并提供局域网连接及自建服务方式。",
      "reasonZh": "适合远程维护自己的设备；近期仍优化桌面捕获开销。不同平台的编解码与权限需核对，远程访问前应配置可靠认证并限制授权设备。",
      "audience": "多设备用户、远程支持和自建服务管理人员"
    },
    {
      "name": "deepseek-ai/chat-demo",
      "url": "https://github.com/deepseek-ai/chat-demo",
      "stars": 5396,
      "weeklyGain": 2443,
      "functionZh": "直接由浏览器调用 DeepSeek API 的静态聊天示例，支持多会话、流式回复、附件和聊天记录导入导出。",
      "reasonZh": "适合学习或搭建简单的个人 API 聊天界面；近期发布了 0.1.4。需要 API 密钥，密钥和记录保存在浏览器；发送内容会进入配置的服务，不等于完全离线。",
      "audience": "API 聊天用户、前端学习者和原型开发者"
    },
    {
      "name": "KKKKhazix/agent-autoloop",
      "url": "https://github.com/KKKKhazix/agent-autoloop",
      "stars": 6485,
      "weeklyGain": 1864,
      "functionZh": "为命令行智能体提供事件调度与后台任务跟进，把事件来源、智能体和通知渠道拆成可替换插件。",
      "reasonZh": "适合研究重复任务如何等待反馈后继续执行；近期仍修复任务停止行为。需要持续运行的主机、已配置的命令行助手及相关权限，部署在电脑上并不意味着关机后还能执行。",
      "audience": "自动化开发者、命令行智能体用户"
    },
    {
      "name": "Tracer-Cloud/opensre",
      "url": "https://github.com/Tracer-Cloud/opensre",
      "stars": 15177,
      "weeklyGain": null,
      "functionZh": "面向 CI/CD 故障的命令行智能体，可读取失败运行、分析原因，并准备修复供代码审阅。",
      "reasonZh": "适合探索构建失败的排查流程；近期仍维护依赖和记录持久化。项目是公开 Alpha，模型和仓库访问需要配置，建议先审阅修复再执行或合并。",
      "audience": "项目维护者、开发运维与持续集成团队"
    }
  ],
  "established": [
    {
      "name": "Zettlr/Zettlr",
      "url": "https://github.com/Zettlr/Zettlr",
      "stars": 13958,
      "weeklyGain": null,
      "functionZh": "面向文本与学术写作的编辑器，提供引用管理集成、全文搜索，以及基于 Pandoc 等工具的多格式导出。",
      "reasonZh": "适合将笔记与出版稿件放在同一写作环境；近期仍修复问题。复杂模板和导出可能需要额外工具，交付前应核对引用、字体和目标格式。",
      "audience": "学术写作者、长文作者和知识管理用户"
    },
    {
      "name": "Stellarium/stellarium",
      "url": "https://github.com/Stellarium/stellarium",
      "stars": 10198,
      "weeklyGain": null,
      "functionZh": "电脑上的开源天象模拟软件，以三维视图展示肉眼、双筒镜或望远镜可见的天空。",
      "reasonZh": "适合学习星空和辅助规划观测；近期仍有构建维护。显示结果依赖时间、地点和设置，实际可见情况还受天气及光污染影响。",
      "audience": "天文爱好者、观测入门者和科普教师"
    },
    {
      "name": "Sigil-Ebook/Sigil",
      "url": "https://github.com/Sigil-Ebook/Sigil",
      "stars": 7073,
      "weeklyGain": null,
      "functionZh": "跨平台 EPUB 编辑器，可编辑 EPUB 2 与 EPUB 3 电子书，并通过插件扩展工作流程。",
      "reasonZh": "适合整理和修订自有电子书；近期仍修复索引生成问题。阅读器的排版支持可能不同，发布前应校验文件并在目标阅读器上预览。",
      "audience": "电子书制作者、作者和排版编辑"
    },
    {
      "name": "janeczku/calibre-web",
      "url": "https://github.com/janeczku/calibre-web",
      "stars": 18615,
      "weeklyGain": null,
      "functionZh": "基于已有 Calibre 数据库的网页书库，可在浏览器中浏览、阅读和下载电子书。",
      "reasonZh": "适合把整理好的 Calibre 书库提供给多个设备访问；近期仍更新依赖和格式处理。需要有效的 Calibre 数据库，开放远程访问前应设置账号权限并备份书库。",
      "audience": "电子书收藏、家庭书库与自建服务用户"
    },
    {
      "name": "sharkdp/fd",
      "url": "https://github.com/sharkdp/fd",
      "stars": 45185,
      "weeklyGain": null,
      "functionZh": "面向命令行的文件查找工具，用简洁参数搜索文件名和目录，支持正则、通配符及并行命令执行。",
      "reasonZh": "适合快速定位本地文件；近期仍维护依赖和平台行为。默认忽略隐藏文件和 Git 忽略项，找不到文件时应先检查这些过滤条件。",
      "audience": "命令行用户、开发者和文件整理人员"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-23 08:03:07 北京时间",
  "publishedAtIso": "2026-11-23T00:03:07Z",
  "growthWindow": "2026.11.23 GitHub Trending 日榜热度参考；OpenGithubs 最新可用周榜为 2026.11.10—2026.11.15，本期项目无可靠周增量，均填 null",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "jingyaogong/minimind",
      "url": "https://github.com/jingyaogong/minimind",
      "stars": 68632,
      "weeklyGain": null,
      "functionZh": "提供小型语言模型的结构与训练代码，覆盖预训练、微调和强化学习等环节，帮助理解模型训练流程。",
      "reasonZh": "适合逐步阅读代码并复现小模型实验；近期仍更新文档。项目宣传的两小时是特定硬件上的 SFT 实测，并非完整训练链路的通用耗时，需要核对显存和数据条件。",
      "audience": "机器学习入门者、模型训练学习者"
    },
    {
      "name": "cursor/plugins",
      "url": "https://github.com/cursor/plugins",
      "stars": 18430,
      "weeklyGain": null,
      "functionZh": "Cursor 官方插件集合与插件规范，按目录提供开发工具、工作流及外部服务的集成。",
      "reasonZh": "适合查找现成集成或参考插件结构；近期仍维护插件资料。需要匹配的 Cursor 环境，第三方服务可能需要账号和额外权限，应逐个核对。",
      "audience": "Cursor 用户、插件作者和开发团队"
    },
    {
      "name": "firecrawl/firecrawl",
      "url": "https://github.com/firecrawl/firecrawl",
      "stars": 207011,
      "weeklyGain": null,
      "functionZh": "把网页抓取为便于处理的 Markdown 等内容，提供本地工具、自建服务与托管 API 及相应 SDK。",
      "reasonZh": "适合为检索或资料整理流程收集网页内容；近期仍有 API 修复。动态网页可能需要本机浏览器，云端功能、费用与本地能力应区分，采集前应确认访问许可。",
      "audience": "信息整理、知识库与网页数据应用开发者"
    },
    {
      "name": "nginx/nginx",
      "url": "https://github.com/nginx/nginx",
      "stars": 32881,
      "weeklyGain": null,
      "functionZh": "提供 Web 服务、反向代理、负载均衡与内容缓存，可作为网页应用和服务的网络入口。",
      "reasonZh": "适合组织多个后端服务的访问；近期有版本发布和协议问题跟进。配置需要网络与系统基础，上线前应检查 TLS、转发规则和访问权限。",
      "audience": "网站维护、后端与自建服务管理人员"
    },
    {
      "name": "obra/superpowers",
      "url": "https://github.com/obra/superpowers",
      "stars": 324150,
      "weeklyGain": null,
      "functionZh": "为编程智能体提供可组合的开发技能，组织需求讨论、实施计划、实现、测试与代码审阅。",
      "reasonZh": "适合建立可重复的 AI 编程流程；本月有正式发布，问题区仍活跃。不同客户端的安装和行为可能不同，模板应适配项目，不能替代实际测试与审阅。",
      "audience": "编程助手用户、开发团队与项目维护者"
    }
  ],
  "established": [
    {
      "name": "BookStackApp/BookStack",
      "url": "https://github.com/BookStackApp/BookStack",
      "stars": 19149,
      "weeklyGain": null,
      "functionZh": "自建信息与文档整理平台，为团队提供接近文字处理软件的内容编辑与知识归档体验。",
      "reasonZh": "适合把操作说明和团队资料集中维护；近期镜像仍有同步提交。主开发与问题跟踪已迁移到 Codeberg，自建前应按官方说明准备环境和备份。",
      "audience": "团队知识库、内部文档与自建服务用户"
    },
    {
      "name": "signalapp/Signal-Desktop",
      "url": "https://github.com/signalapp/Signal-Desktop",
      "stars": 16741,
      "weeklyGain": null,
      "functionZh": "连接手机 Signal 的桌面通信客户端，可在 Windows、macOS 和 Linux 电脑上收发消息。",
      "reasonZh": "适合在电脑处理已有 Signal 对话；近期仍发布测试版本。需要先与 Android 或 iOS 客户端关联，日常使用可优先选择官方正式版。",
      "audience": "Signal 用户、跨设备通信用户"
    },
    {
      "name": "navidrome/navidrome",
      "url": "https://github.com/navidrome/navidrome",
      "stars": 24903,
      "weeklyGain": null,
      "functionZh": "自建音乐收藏服务器，可通过浏览器和兼容的移动客户端播放自己的音乐资料库。",
      "reasonZh": "适合在多台设备访问已有音乐收藏；近期仍修复信息刷新问题。主分支可能不稳定，宜使用正式发布包，并维护媒体文件和数据库备份。",
      "audience": "音乐收藏者、家庭服务器与 NAS 用户"
    },
    {
      "name": "LibreCAD/LibreCAD",
      "url": "https://github.com/LibreCAD/LibreCAD",
      "stars": 6629,
      "weeklyGain": null,
      "functionZh": "跨平台二维 CAD 绘图软件，支持编辑二维图纸，并提供多种图纸与图像格式转换命令。",
      "reasonZh": "适合制作平面图和简单工程图；近期仍修复字体处理问题。默认分支是预发布代码，DWG 支持取决于构建选项，交换图纸前应核对尺寸与格式。",
      "audience": "二维制图学习者、创客与工程绘图人员"
    },
    {
      "name": "sharkdp/bat",
      "url": "https://github.com/sharkdp/bat",
      "stars": 61374,
      "weeklyGain": null,
      "functionZh": "在终端显示文本文件，提供语法高亮、Git 修改提示、不可见字符显示和自动分页。",
      "reasonZh": "适合阅读代码、配置与日志；近期仍有代码和文档维护。管道输出与终端显示行为有所不同，替换现有 cat 命令前应检查脚本兼容。",
      "audience": "命令行用户、开发者与系统维护人员"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-20 08:00:18 北京时间",
  "publishedAtIso": "2026-11-20T00:00:18Z",
  "growthWindow": "2026.11.20 GitHub Trending 日榜热度参考；OpenGithubs 最新可用周榜为 2026.11.10—2026.11.15，本期项目无可靠周增量，均填 null",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "HKUDS/CLI-Anything",
      "url": "https://github.com/HKUDS/CLI-Anything",
      "stars": 60533,
      "weeklyGain": null,
      "functionZh": "为软件构建可供智能体调用的命令行接口，并提供 CLI-Hub 来查找、安装和管理社区工具封装。",
      "reasonZh": "适合把图形软件或既有工具接入自动化流程；主分支最近提交在 9 月，问题区仍有活动。部分封装还需安装对应的原始软件，接口可用性应逐个验证。",
      "audience": "软件自动化、智能体开发与工具集成人员"
    },
    {
      "name": "openvinotoolkit/openvino",
      "url": "https://github.com/openvinotoolkit/openvino",
      "stars": 11554,
      "weeklyGain": null,
      "functionZh": "用于优化和部署深度学习推理的工具包，可接入多种模型框架并在支持的 CPU、Intel GPU 或 NPU 上运行。",
      "reasonZh": "适合评估现有设备的模型部署方案；近期仍修复算子精度问题。设备、模型和算子支持要按版本核对，性能提升需要用自己的模型与数据实测。",
      "audience": "本地 AI、边缘设备和模型部署开发者"
    },
    {
      "name": "mjmirza/app-store-compliance",
      "url": "https://github.com/mjmirza/app-store-compliance",
      "stars": 1817,
      "weeklyGain": null,
      "functionZh": "社区维护的应用上架检查资料与提交前扫描工具，整理 App Store、Google Play 常见拒审情形及排查步骤。",
      "reasonZh": "适合在提交前补充检查清单；本月有版本发布，问题区仍跟进脚本修复。资料和扫描结果可能不完整，不能保证过审，最终应回查平台官方要求。",
      "audience": "移动应用开发者、测试与发布负责人"
    },
    {
      "name": "XiaoYouChR/Ghost-Downloader-3",
      "url": "https://github.com/XiaoYouChR/Ghost-Downloader-3",
      "stars": 12677,
      "weeklyGain": null,
      "functionZh": "集中管理多协议下载的客户端，支持 HTTP、BT 等任务，以及浏览器扩展和远程调用接口。",
      "reasonZh": "适合把多个下载来源放到同一界面管理；近期发布版本并修复安装包。应只下载有权获取的内容，使用扩展接管下载时需核对账号和浏览器授权范围。",
      "audience": "多来源文件下载、素材管理与桌面用户"
    },
    {
      "name": "zhouxiaoka/autoclip",
      "url": "https://github.com/zhouxiaoka/autoclip",
      "stars": 11195,
      "weeklyGain": null,
      "functionZh": "桌面视频剪辑工具，从长视频中筛选片段，生成字幕、封面和发布文案，可进入编辑器继续调整。",
      "reasonZh": "适合把已获授权的播客、访谈或课程整理成短视频；本月有发布，问题区仍有反馈。云端模型可能收费，片段语境、字幕和人物取景需人工审阅。",
      "audience": "视频创作者、课程运营与内容编辑"
    }
  ],
  "established": [
    {
      "name": "toeverything/AFFiNE",
      "url": "https://github.com/toeverything/AFFiNE",
      "stars": 75150,
      "weeklyGain": null,
      "functionZh": "把文档、白板、数据库和页面链接放到同一工作区，支持本地优先的笔记组织与跨设备协作。",
      "reasonZh": "适合把文字记录与视觉规划结合起来；近期仍维护编辑器。正式版与 Canary 版应区分，自建或同步前需规划备份，并核对所需云端与 AI 功能的服务条件。",
      "audience": "个人知识管理、项目规划与协作团队"
    },
    {
      "name": "jitsi/jitsi-meet",
      "url": "https://github.com/jitsi/jitsi-meet",
      "stars": 30274,
      "weeklyGain": null,
      "functionZh": "开源视频会议平台，提供浏览器与移动端接入、屏幕内容分享、聊天和投票，也可自行部署。",
      "reasonZh": "适合举办在线讨论或集成会议能力；近期仍更新核心依赖。自建需要维护服务器和网络，使用公共实例发起会议需按当前服务要求登录。",
      "audience": "远程协作、在线教学与会议服务开发人员"
    },
    {
      "name": "restic/restic",
      "url": "https://github.com/restic/restic",
      "stars": 37307,
      "weeklyGain": null,
      "functionZh": "跨平台备份程序，把文件保存为可恢复的快照，支持本地目录、SFTP 及多种对象存储后端。",
      "reasonZh": "适合建立可自动执行的文件备份；近期发布了新版本。备份密码遗失可能导致数据无法恢复，应妥善保管并定期做恢复演练。",
      "audience": "个人文件备份、服务器维护与自建服务用户"
    },
    {
      "name": "opentoonz/opentoonz",
      "url": "https://github.com/opentoonz/opentoonz",
      "stars": 8310,
      "weeklyGain": null,
      "functionZh": "开源二维动画制作软件，可用于搭建绘制、动画与后期制作流程。",
      "reasonZh": "适合系统学习二维动画制作；近期仍有代码维护。学习成本较高，日常使用宜从官方稳定安装包开始，夜间构建应先用副本项目测试。",
      "audience": "二维动画学习者、动画作者与创作团队"
    },
    {
      "name": "matplotlib/matplotlib",
      "url": "https://github.com/matplotlib/matplotlib",
      "stars": 23491,
      "weeklyGain": null,
      "functionZh": "Python 可视化库，用于制作静态、动画和交互图表，并输出适合报告或出版的图形。",
      "reasonZh": "适合把分析过程与图表代码一起复用；近期仍修复类型相关问题。需要 Python 基础，字体、单位和图形表达应结合数据与输出环境检查。",
      "audience": "数据分析、科研绘图与 Python 学习者"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-18 08:07:18 北京时间",
  "publishedAtIso": "2026-11-18T00:07:18Z",
  "growthWindow": "2026.11.10—2026.11.15（OpenGithubs 周榜统计区间）；2026.11.18 GitHub Trending 日榜仅作热度参考，无可靠周口径者填 null",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/511fb047292556b5fd17c071d94d720be28fa787/README.md",
  "rising": [
    {
      "name": "zortos293/Lichii",
      "url": "https://github.com/zortos293/Lichii",
      "stars": 9641,
      "weeklyGain": 6987,
      "functionZh": "实验性的 Nintendo Switch 和 Switch 2 模拟器，提供渲染与游戏兼容性开发，并有社区兼容性报告可查。",
      "reasonZh": "适合观察模拟器的兼容性进展；近期仍发布构建并修复着色器。项目仍处实验阶段，不附带游戏或系统文件，实际兼容性因游戏和硬件而异。",
      "audience": "模拟器研究者、测试者与自制程序开发者"
    },
    {
      "name": "patch-gg/pixelfx",
      "url": "https://github.com/patch-gg/pixelfx",
      "stars": 7978,
      "weeklyGain": 4925,
      "functionZh": "像素风动画特效库，可在网页图库预览、重配颜色或镜像，也可导出精灵图供游戏项目使用。",
      "reasonZh": "适合快速试验天气、界面或粒子动画；近期仍有文档提交和社区活动。导出素材后应核对帧率、调色板和目标引擎的导入设置。",
      "audience": "像素美术创作者、独立游戏开发者和原型设计师"
    },
    {
      "name": "getarcaneapp/arcane",
      "url": "https://github.com/getarcaneapp/arcane",
      "stars": 9308,
      "weeklyGain": null,
      "functionZh": "用于管理 Docker 的网页界面，可在仪表板查看容器，并管理基于 Compose 的项目。",
      "reasonZh": "适合集中维护自建服务；近期发布了 3.0.1 并改进活动记录。部署前要核对 2.x 与 3.x 的差异，并限制管理界面的访问权限。",
      "audience": "家庭服务器、自建服务和 Docker 管理用户"
    },
    {
      "name": "mvanhorn/last30days-skill",
      "url": "https://github.com/mvanhorn/last30days-skill",
      "stars": 69031,
      "weeklyGain": null,
      "functionZh": "给智能体提供近期话题调研能力，从 Reddit、Hacker News、GitHub 等来源收集讨论，并整理成带线索的摘要。",
      "reasonZh": "适合快速了解近期讨论并找到后续阅读入口；近几日有发布和文档更新。部分来源需额外配置，互动热度不等于事实可信度，关键结论应回查原文。",
      "audience": "内容策划、产品研究和信息检索用户"
    },
    {
      "name": "google-research/paper-orchestra",
      "url": "https://github.com/google-research/paper-orchestra",
      "stars": 2960,
      "weeklyGain": null,
      "functionZh": "用多个智能体把研究想法与实验日志整理成 LaTeX 论文草稿，分工处理提纲、文献、正文和图表。",
      "reasonZh": "适合探索如何把研究记录整理成可编辑草稿；近期有代码修复。需要配置模型服务，引用、图表和实验结论应逐项与原始资料核对，并遵循投稿方的 AI 使用规则。",
      "audience": "研究人员、科研写作支持和论文工具开发者"
    }
  ],
  "established": [
    {
      "name": "sveltejs/svelte",
      "url": "https://github.com/sveltejs/svelte",
      "stars": 89582,
      "weeklyGain": null,
      "functionZh": "网页界面编译器，将声明式组件转换成更新页面的 JavaScript，用于构建交互式网页应用。",
      "reasonZh": "适合把交互和展示拆成可维护组件；近期仍更新依赖。接入现有项目需核对 Svelte 版本及构建方式，并在真实浏览器中验证交互。",
      "audience": "前端开发者、界面原型制作者与 Web 学习者"
    },
    {
      "name": "logseq/logseq",
      "url": "https://github.com/logseq/logseq",
      "stars": 45634,
      "weeklyGain": null,
      "functionZh": "开源知识管理工具，用于记录和组织笔记，并提供数据库版及插件扩展。",
      "reasonZh": "适合将长期积累的笔记集中整理；近期仍发布夜间构建并更新本地化。数据库版仍为测试版，新移动端和实时协作处于更早阶段，试用前建议备份并用独立测试笔记库。",
      "audience": "学习笔记、研究记录和个人知识库用户"
    },
    {
      "name": "qarmin/czkawka",
      "url": "https://github.com/qarmin/czkawka",
      "stars": 35275,
      "weeklyGain": null,
      "functionZh": "跨平台文件整理工具，可查找重复文件、空目录、大文件以及相似图片；仓库提供 Krokiet 图形界面与命令行。",
      "reasonZh": "适合清理下载目录和重复照片；近期仍有代码改进。相似图片未必能够互换，删除前应逐项预览并备份；新用户可优先试用维护中的 Krokiet 界面。",
      "audience": "照片整理、磁盘清理和本地文件管理用户"
    },
    {
      "name": "OpenTTD/OpenTTD",
      "url": "https://github.com/OpenTTD/OpenTTD",
      "stars": 8512,
      "weeklyGain": null,
      "functionZh": "开源交通经营模拟游戏，可建造并经营运输网络，也支持联机与附加内容。",
      "reasonZh": "适合体验线路规划和运输网络经营；近期仍有翻译更新。候选版和夜间版可能不如稳定版可靠，联机前宜核对各端版本和模组。",
      "audience": "经营模拟玩家、交通网络爱好者和多人联机玩家"
    },
    {
      "name": "photoview/photoview",
      "url": "https://github.com/photoview/photoview",
      "stars": 6580,
      "weeklyGain": null,
      "functionZh": "面向自建服务器的照片与视频图库，扫描指定目录并生成缩略图，以原文件夹结构在网页中展示媒体。",
      "reasonZh": "适合浏览已有的家庭或摄影素材库；近期仍更新文档并处理问题。正式发布间隔较长，使用开发分支前应核对数据库升级要求，图库不能替代原文件备份。",
      "audience": "摄影爱好者、家庭相册与 NAS 管理用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-16 08:00:00 北京时间",
  "publishedAtIso": "2026-11-16T00:00:00Z",
  "growthWindow": "2026.11.16 GitHub Trending 日榜热度参考；OpenGithubs 最新可用周榜为 2026.11.03—2026.11.08，本期项目无可靠周增量，均填 null",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "dream-num/univer",
      "url": "https://github.com/dream-num/univer",
      "stars": 25593,
      "weeklyGain": null,
      "functionZh": "可嵌入网页产品的办公 SDK，提供电子表格、文档编辑、公式计算和可扩展的插件框架。",
      "reasonZh": "适合给业务系统加入可编辑表格和计算能力；近期发布了 1.5.0。开源核心可独立使用，部分协作与文件处理能力属于商业扩展，应先核对所需功能。",
      "audience": "业务系统开发者、表格产品团队"
    },
    {
      "name": "backnotprop/plannotator",
      "url": "https://github.com/backnotprop/plannotator",
      "stars": 11819,
      "weeklyGain": null,
      "functionZh": "在本地浏览器里标注编程助手给出的计划、规格和原型，也可审阅代码差异或 PR，把反馈交还给助手。",
      "reasonZh": "适合把审阅意见指向具体段落或改动；近期仍在改进收件箱。不同助手的接入方式不同，批注可以辅助审阅，关键改动仍需人工确认。",
      "audience": "Codex 等编程助手用户、代码审阅者"
    },
    {
      "name": "google-labs-code/stitch-skills",
      "url": "https://github.com/google-labs-code/stitch-skills",
      "stars": 9277,
      "weeklyGain": null,
      "functionZh": "为 Google Stitch 提供一组技能和插件，可用文字或图片生成界面方案、修改设计，并把设计稿转换为组件。",
      "reasonZh": "适合在设计稿和前端原型之间迭代；近期问题区仍有活动，但主分支最近一次提交在 8 月。需要配置 Stitch MCP 和相应凭据，生成组件仍需验证。",
      "audience": "产品设计师、前端开发者、原型制作人员"
    },
    {
      "name": "ag-ui-protocol/ag-ui",
      "url": "https://github.com/ag-ui-protocol/ag-ui",
      "stars": 17832,
      "weeklyGain": null,
      "functionZh": "以标准事件连接智能体后端和面向用户的前端，支持通过 SSE、WebSocket 等方式传递运行过程和交互信息。",
      "reasonZh": "适合让应用以一致方式呈现助手的输出与状态；近几日有发布和修复。它提供协议与连接工具，应用仍要实现自己的界面、权限及错误处理。",
      "audience": "智能体产品、前端和后端开发团队"
    },
    {
      "name": "ggml-org/ggml",
      "url": "https://github.com/ggml-org/ggml",
      "stars": 15898,
      "weeklyGain": null,
      "functionZh": "面向机器学习的 C/C++ 张量库，支持多种处理器和计算后端，并提供低位量化等基础能力。",
      "reasonZh": "适合开发和研究在不同硬件上运行的轻量推理；近期发布了 1.0.0。它是底层库，需自行集成；不同后端的算子支持和性能应以实际测试为准。",
      "audience": "本地模型、数值计算和推理引擎开发者"
    }
  ],
  "established": [
    {
      "name": "jgraph/drawio",
      "url": "https://github.com/jgraph/drawio",
      "stars": 9383,
      "weeklyGain": null,
      "functionZh": "浏览器端图表与白板编辑器，可用于制作流程图、结构图和协作讨论所需的示意图。",
      "reasonZh": "适合把流程和系统关系画清楚；11 月有新版本，问题区仍有活动。此仓库版本不支持实时协同编辑，SVG 导出主要用于嵌入页面。",
      "audience": "流程设计、技术文档与团队沟通人员"
    },
    {
      "name": "typst/typst",
      "url": "https://github.com/typst/typst",
      "stars": 57217,
      "weeklyGain": null,
      "functionZh": "基于标记语言的排版工具，提供本地编译器与命令行，支持公式、参考文献和可复用的格式规则。",
      "reasonZh": "适合将报告或论文的内容与排版一起纳入版本管理；近期仍有代码和问题跟进。已有 LaTeX 模板通常需要重新适配，交付前也要检查字体与投稿要求。",
      "audience": "论文作者、科研人员、技术写作者"
    },
    {
      "name": "KDE/kdenlive",
      "url": "https://github.com/KDE/kdenlive",
      "stars": 6117,
      "weeklyGain": null,
      "functionZh": "基于 MLT 和 KDE 的开源视频编辑器，支持在桌面上剪辑视频并使用音视频效果。",
      "reasonZh": "适合制作教程、短片和家庭视频；GitHub 镜像近期仍同步开发。日常项目宜使用官网稳定版，并提前用实际素材验证预览和输出。",
      "audience": "视频创作者、剪辑学习者"
    },
    {
      "name": "miniflux/v2",
      "url": "https://github.com/miniflux/v2",
      "stars": 9941,
      "weeklyGain": null,
      "functionZh": "自建订阅阅读器，支持 RSS、Atom、JSON Feed、OPML 导入导出，以及分类、收藏和全文搜索。",
      "reasonZh": "适合用一个界面跟进多个站点和播客；本月有发布且仍跟进性能改进。自建需要维护 PostgreSQL、安排备份，内容更新取决于订阅源。",
      "audience": "新闻订阅者、研究资料收集者、自建服务用户"
    },
    {
      "name": "mixxxdj/mixxx",
      "url": "https://github.com/mixxxdj/mixxx",
      "stars": 7403,
      "weeklyGain": null,
      "functionZh": "跨平台 DJ 软件，可在 Windows、macOS 和 Linux 上进行现场音乐混音。",
      "reasonZh": "适合整理现场混音工作流或练习打碟；近期仍维护音效与控制器支持。现场演出宜用稳定版，并提前核对控制器映射和声卡配置。",
      "audience": "DJ 学习者、音乐爱好者与现场演出人员"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-13 08:05:58 北京时间",
  "publishedAtIso": "2026-11-13T00:05:58Z",
  "growthWindow": "2026.11.13 GitHub Trending 日榜热度参考；OpenGithubs 最新可用周榜为 2026.11.03—2026.11.08，本期入选项目无可靠周增量，均填 null",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "GoogleChrome/modern-web-guidance-src",
      "url": "https://github.com/GoogleChrome/modern-web-guidance-src",
      "stars": 2873,
      "weeklyGain": null,
      "functionZh": "Modern Web Guidance 的源仓库，包含编写、校准和评估网页开发指南所用的代码与文档。配套指南把浏览器兼容性与现代 Web 实践提供给编程助手。",
      "reasonZh": "适合检查生成代码是否沿用了过时做法；近期仍扩充扫描规则。源仓库面向贡献和评估，日常使用可从配套指南入手，兼容性仍需按目标浏览器实测。",
      "audience": "前端开发者、网页标准学习者和编程助手用户"
    },
    {
      "name": "QwenLM/qwen-code",
      "url": "https://github.com/QwenLM/qwen-code",
      "stars": 29792,
      "weeklyGain": null,
      "functionZh": "开源 AI 编程助手，支持在终端等界面阅读项目、协助改代码，并接入技能与 MCP 工具。",
      "reasonZh": "适合试验不同模型的开发流程；近期有预览版和维护提交。模型凭据与费用取决于服务商，预览功能可能变化，执行命令和修改文件前应检查授权。",
      "audience": "终端开发者、代码维护者和 AI 编程工具用户"
    },
    {
      "name": "ashhart/TensorFold",
      "url": "https://github.com/ashhart/TensorFold",
      "stars": 1930,
      "weeklyGain": null,
      "functionZh": "用 Zig 实现的大语言模型推理服务，可直接读取模型权重，在 Apple Silicon 或支持的 NVIDIA GPU 上运行模型。",
      "reasonZh": "适合研究如何在本机提供模型推理服务；近期有版本和变更记录。模型与硬件支持需看项目文档，显存或统一内存用量会随模型、上下文和并发变化。",
      "audience": "本地模型部署、推理引擎与 GPU 开发者"
    },
    {
      "name": "addyosmani/agent-skills",
      "url": "https://github.com/addyosmani/agent-skills",
      "stars": 116657,
      "weeklyGain": null,
      "functionZh": "为编程助手提供从写规格、制定计划到实现、测试、审查和发布的工作流程与检查要求。",
      "reasonZh": "适合给团队的 AI 编程任务建立一致的检查步骤；近期仍有文档维护讨论。需要支持技能的助手，流程模板应按项目裁剪，测试和人工审阅仍要落实。",
      "audience": "编程助手用户、开发团队与代码审阅者"
    },
    {
      "name": "nvm-sh/nvm",
      "url": "https://github.com/nvm-sh/nvm",
      "stars": 96006,
      "weeklyGain": null,
      "functionZh": "按用户安装并在 shell 会话中切换 Node.js 版本，便于在同一台电脑上运行依赖不同 Node.js 版本的项目。",
      "reasonZh": "适合维护多个前端或 Node.js 项目；近期仍修复下载校验。面向兼容 POSIX 的 shell，Windows 原生 PowerShell 用户应先核对环境，WSL 可按项目说明使用。",
      "audience": "JavaScript 开发者、多项目维护者和持续集成维护人员"
    }
  ],
  "established": [
    {
      "name": "arduino/arduino-ide",
      "url": "https://github.com/arduino/arduino-ide",
      "stars": 3349,
      "weeklyGain": null,
      "functionZh": "Arduino IDE 2.x 桌面开发环境的源仓库，用于编辑 Arduino 程序，并通过 Arduino CLI 完成编译和上传。",
      "reasonZh": "适合把代码写入开发板并开展电子制作；近期有正式版本与翻译更新。使用前需确认板卡支持包、驱动和串口，旧版 IDE 对应另一个仓库。",
      "audience": "电子创客、Arduino 入门者和硬件课程教师"
    },
    {
      "name": "GNOME/gimp",
      "url": "https://github.com/GNOME/gimp",
      "stars": 6582,
      "weeklyGain": null,
      "functionZh": "GNU 图像处理程序的 GitHub 镜像，对应 GIMP 桌面软件，可用于照片调整、图层合成与图像编辑。",
      "reasonZh": "适合需要自由编辑本地图片的人；镜像近期仍同步图像文档格式相关修复。默认分支是开发版，日常使用可从官网获取稳定版，项目问题主要在 GNOME GitLab 跟踪。",
      "audience": "摄影爱好者、图像编辑学习者和素材制作者"
    },
    {
      "name": "neovim/neovim",
      "url": "https://github.com/neovim/neovim",
      "stars": 103630,
      "weeklyGain": null,
      "functionZh": "可扩展的 Vim 系文本编辑器，支持插件、可编程终端、异步任务和外部界面。",
      "reasonZh": "适合构建以键盘为主的代码和文本编辑环境；近期仍修复进程处理问题。配置与插件有学习成本，日常工作宜优先使用稳定版并按需添加插件。",
      "audience": "终端用户、Vim 用户和代码维护者"
    },
    {
      "name": "ArchiveBox/ArchiveBox",
      "url": "https://github.com/ArchiveBox/ArchiveBox",
      "stars": 29020,
      "weeklyGain": null,
      "functionZh": "自建网页归档工具，可把网址或书签保存为 HTML、截图、PDF 等格式，并通过网页界面、命令行或 API 管理。",
      "reasonZh": "适合保留可能改版或下线的研究资料；近期仍更新候选版本。动态内容和登录页面的保存效果要逐项核实，私有归档应限制访问并安排备份。",
      "audience": "研究人员、网页资料整理与自建服务用户"
    },
    {
      "name": "nextcloud/server",
      "url": "https://github.com/nextcloud/server",
      "stars": 37497,
      "weeklyGain": null,
      "functionZh": "自建文件同步与共享服务器，可在多台设备访问文件，并通过应用扩展日历、联系人等协作功能。",
      "reasonZh": "适合个人或团队自行管理共享资料；近期有正式版本与功能维护。自建需负责升级、访问权限和备份，启用同步前应规划容量和恢复方式。",
      "audience": "家庭服务器、团队文件协作与自建网盘用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-11 08:00:26 北京时间",
  "publishedAtIso": "2026-11-11T00:00:26Z",
  "growthWindow": "2026.11.11 Trending 日榜仅作热度参考；jakubkrehel/skills 周增量采用 OpenGithubs 2026.11.03—2026.11.08 周榜，其余无可靠周口径均为 null",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/f76afca5f43a41961361507b449c02fb90f0fbcd/README.md",
  "rising": [
    {
      "name": "meta/astryx",
      "url": "https://github.com/meta/astryx",
      "stars": 22727,
      "weeklyGain": null,
      "functionZh": "基于 React 的开源设计系统，提供界面组件、主题、深色模式和命令行工具，可通过 CSS 变量定制品牌样式。",
      "reasonZh": "适合搭建风格一致的产品界面；近期持续发布并修复组件。当前仍为 Beta，要求 React 19 或更新版本，接入现有项目应先测试交互与样式兼容。",
      "audience": "前端开发者、设计系统维护者"
    },
    {
      "name": "homeassistant-ai/ha-mcp",
      "url": "https://github.com/homeassistant-ai/ha-mcp",
      "stars": 6625,
      "weeklyGain": null,
      "functionZh": "把 Home Assistant 设备和配置能力通过 MCP 提供给 AI 客户端，用于查询状态、配置自动化和管理智能家居。",
      "reasonZh": "适合已有 Home Assistant 的用户探索自然语言操作；近期仍发布开发版本。需要适配的 Home Assistant 和管理员授权，应保护连接地址与令牌，修改设备或自动化前先备份和确认。",
      "audience": "智能家居、自建服务与自动化用户"
    },
    {
      "name": "we-promise/sure",
      "url": "https://github.com/we-promise/sure",
      "stars": 11907,
      "weeklyGain": null,
      "functionZh": "从 Maybe Finance 延续的社区个人财务应用，可自建服务，通过网页或其他客户端集中查看和整理个人财务数据。",
      "reasonZh": "适合希望自行掌握财务记录的人；近期持续维护。需要维护服务和备份，数据量大时可能有性能问题；测试版与稳定版应区分，它是管理工具，不替代专业判断。",
      "audience": "个人记账、财务资料整理与自建服务用户"
    },
    {
      "name": "vercel-labs/agent-browser",
      "url": "https://github.com/vercel-labs/agent-browser",
      "stars": 49184,
      "weeklyGain": null,
      "functionZh": "面向 AI 智能体的浏览器自动化命令行工具，把网页转换为带元素引用的文本快照，再执行点击、输入和导航。",
      "reasonZh": "适合建立可检查的网页操作流程；近期发布版本并维护安装包。需安装浏览器和系统依赖，页面变化后要重新读取快照，登录与提交等操作应限制权限并核验结果。",
      "audience": "网页自动化、测试和智能体开发者"
    },
    {
      "name": "jakubkrehel/skills",
      "url": "https://github.com/jakubkrehel/skills",
      "stars": 11960,
      "weeklyGain": 1920,
      "functionZh": "一组界面设计工程技能，覆盖排版、颜色、布局、文案和可访问性，可审阅页面或分支中的界面变化。",
      "reasonZh": "适合让编程智能体按明确维度检查界面；近期仍修复技能引用。需要支持技能的智能体环境，自动审阅不能替代真实用户、键盘和屏幕阅读器测试。",
      "audience": "使用编程智能体制作界面的设计者与开发者"
    }
  ],
  "established": [
    {
      "name": "streetcomplete/StreetComplete",
      "url": "https://github.com/streetcomplete/StreetComplete",
      "stars": 5143,
      "weeklyGain": null,
      "functionZh": "通过地图上的简单实地调查问题，帮助用户补充 OpenStreetMap 的道路、地点等信息，不需要先学习完整的地图标记规则。",
      "reasonZh": "适合散步或出行时贡献附近地图数据；近期仍修复问题。回答会通过个人 OSM 账号成为公开编辑，应以现场观察为准，不能仅凭猜测填写。",
      "audience": "地图爱好者、步行探索与社区贡献者"
    },
    {
      "name": "transmission/transmission",
      "url": "https://github.com/transmission/transmission",
      "stars": 15409,
      "weeklyGain": null,
      "functionZh": "跨平台 BitTorrent 客户端，提供桌面界面、无界面服务与网页远程控制，可下载和分发种子中的文件。",
      "reasonZh": "适合分发或获取获授权的大文件；近期仍维护桌面功能。远程控制应配置访问保护，部分文档仍在更新，下载内容的来源和授权需自行核对。",
      "audience": "开源镜像、大文件传输与自建下载服务用户"
    },
    {
      "name": "dbeaver/dbeaver",
      "url": "https://github.com/dbeaver/dbeaver",
      "stars": 52389,
      "weeklyGain": null,
      "functionZh": "跨平台数据库工具，提供 SQL 编辑、数据浏览、结构查看、ER 图和导入导出等功能，可连接多种数据库。",
      "reasonZh": "适合把多个数据库集中到图形界面管理；近期仍有发布和维护。需要相应驱动及账号权限，编辑生产数据前应检查事务设置并备份。",
      "audience": "数据库开发、运维与数据分析人员"
    },
    {
      "name": "penpot/penpot",
      "url": "https://github.com/penpot/penpot",
      "stars": 62263,
      "weeklyGain": null,
      "functionZh": "基于开放标准的产品界面设计平台，支持实时协作、设计变量、弹性布局及设计检查，可使用网页服务或自行部署。",
      "reasonZh": "适合设计与开发共同维护组件和界面规范；近期有稳定版本及性能问题维护。自建实例需维护服务和备份，设计稿仍需经过实际代码实现与交互验收。",
      "audience": "产品设计师、前端团队与设计系统维护者"
    },
    {
      "name": "wezterm/wezterm",
      "url": "https://github.com/wezterm/wezterm",
      "stars": 29517,
      "weeklyGain": null,
      "functionZh": "基于 Rust 的跨平台终端模拟器和多路复用工具，使用 GPU 加速，为命令行工作提供可配置的桌面环境。",
      "reasonZh": "适合长期使用终端的人；近期仍有文档与平台修复。正式发布间隔较长，选择稳定版或夜间版前应评估需求，显示效果也应在自己的图形环境中验证。",
      "audience": "开发者、服务器维护与命令行用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-09 08:06:19 北京时间",
  "publishedAtIso": "2026-11-09T00:06:19Z",
  "growthWindow": "2026.11.03—2026.11.08（OpenGithubs 周榜统计区间）；高星实用项目无可靠周增量，填 null",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/f76afca5f43a41961361507b449c02fb90f0fbcd/README.md",
  "rising": [
    {
      "name": "heydamir/unslop",
      "url": "https://github.com/heydamir/unslop",
      "stars": 11965,
      "weeklyGain": 3945,
      "functionZh": "面向 Codex、Claude Code 等工具的界面改版技能，可检查页面的排版、间距和视觉元素，再按选定方向逐步修改。",
      "reasonZh": "适合给已有看板或落地页做视觉审阅；近期仍在修复网页快照。分析在线页面需要 Playwright 和 Chromium，改动仍应通过真实设备和可访问性检查。",
      "audience": "网页设计、前端开发与 AI 辅助建站用户"
    },
    {
      "name": "storytold/craft-anything",
      "url": "https://github.com/storytold/craft-anything",
      "stars": 22557,
      "weeklyGain": 3836,
      "functionZh": "通过可见的网页、界面截图等资料研究软件行为，组织编程智能体构建独立原型，并检查原型与参考目标的差异。",
      "reasonZh": "适合学习产品交互和验证原型；近期有发布并持续修复。仍处于早期 Alpha，部分智能体接入未充分验证；只应使用有权使用的参考资料。",
      "audience": "独立开发者、产品原型和交互研究人员"
    },
    {
      "name": "wangzan101/Mika",
      "url": "https://github.com/wangzan101/Mika",
      "stars": 7737,
      "weeklyGain": 3339,
      "functionZh": "运行在安卓手机上的 AI 助手，可处理网页和文件，并在配对手机控制后，通过后台画面操作应用。",
      "reasonZh": "适合试验移动端重复操作；近期有版本发布和兼容性修复。需要配置模型，控制应用通常要配对无线调试；发送消息、下单等操作应先人工核对。",
      "audience": "安卓自动化和手机 AI 助手探索者"
    },
    {
      "name": "anhao/ai-pose-gallery-zh",
      "url": "https://github.com/anhao/ai-pose-gallery-zh",
      "stars": 6441,
      "weeklyGain": 2667,
      "functionZh": "把姿势白模、深度图、服装及人像参考整理为中文图库，并提供角色参考组合界面和 ComfyUI 节点。",
      "reasonZh": "适合快速找姿势和构图参考；近期仍整理素材索引。图库含默认隐藏的成人向素材，原图版权属于原作者；商用或使用真人肖像前应另行核对授权。",
      "audience": "插画、角色设计与 ComfyUI 工作流用户"
    },
    {
      "name": "CopilotKit/OpenBot",
      "url": "https://github.com/CopilotKit/OpenBot",
      "stars": 10478,
      "weeklyGain": 2813,
      "functionZh": "可自建的 AI 助手工作台，为助手提供浏览器、文件和工具，可接入 AG-UI 智能体并记录操作。",
      "reasonZh": "适合试验可审阅的助手流程；近期有新版本及安装更新修复。需配置模型与运行环境；多人使用前应设置登录和工具权限，敏感操作仍需人工审批。",
      "audience": "智能体开发、自动化与内部工具维护团队"
    }
  ],
  "established": [
    {
      "name": "qgis/QGIS",
      "url": "https://github.com/qgis/QGIS",
      "stars": 14797,
      "weeklyGain": null,
      "functionZh": "跨平台地理信息系统，管理矢量、栅格等空间数据，可制作专题地图并执行空间分析。",
      "reasonZh": "适合把地理数据整理成可解释的地图；近期仍有测试和界面维护。分析前应核对数据来源与坐标参考系，插件需确认版本兼容。",
      "audience": "地图制作者、地理研究及空间数据分析人员"
    },
    {
      "name": "OpenRefine/OpenRefine",
      "url": "https://github.com/OpenRefine/OpenRefine",
      "stars": 12090,
      "weeklyGain": null,
      "functionZh": "在本机浏览器中导入、检查和清洗杂乱数据，支持对齐外部数据源并补充信息。",
      "reasonZh": "适合清理表格中的拼写差异、重复项及格式问题；近期仍修复数据关联功能。批量转换前应保留原始文件，使用在线对齐服务时应核对发送的数据范围。",
      "audience": "表格清洗、数据分析与资料整理人员"
    },
    {
      "name": "prusa3d/PrusaSlicer",
      "url": "https://github.com/prusa3d/PrusaSlicer",
      "stars": 9467,
      "weeklyGain": null,
      "functionZh": "把三维模型切片成打印指令，支持 FDM 和 mSLA 打印机，可调整打印参数并预览生成的指令。",
      "reasonZh": "适合检查模型布局和打印设置；近期仍更新配置及测试版。应按实际打印机和材料选择配置，日常打印宜优先使用稳定版。",
      "audience": "三维打印用户、创客与原型制作人员"
    },
    {
      "name": "KDE/krita",
      "url": "https://github.com/KDE/krita",
      "stars": 10717,
      "weeklyGain": null,
      "functionZh": "开源数字绘画软件，用于从草图到成稿的插画、漫画、概念设计及贴图绘制。",
      "reasonZh": "适合在桌面上完成绘画项目；GitHub 镜像近期仍同步构建修复。主仓库和问题跟踪由 KDE 维护，日常创作可从官网选择稳定版。",
      "audience": "插画师、漫画作者与数字绘画学习者"
    },
    {
      "name": "google-deepmind/mujoco",
      "url": "https://github.com/google-deepmind/mujoco",
      "stars": 16392,
      "weeklyGain": null,
      "functionZh": "通用物理仿真引擎，模拟多关节结构与环境的接触和运动，提供交互可视化、C API 和 Python 绑定。",
      "reasonZh": "适合在实物实验前测试机器人或运动模型；近期有版本发布和文档维护。需要建模和编程基础，仿真精度取决于参数，结果仍应与实测对照。",
      "audience": "机器人、生物力学及物理仿真研究开发人员"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-06 08:00:03 北京时间",
  "publishedAtIso": "2026-11-06T00:00:03Z",
  "growthWindow": "2026.10.27—2026.11.01（OpenGithubs 最新可用周榜）；2026.11.06 Trending 日榜仅作热度参考，auto-ontology 无可靠周增量，填 null",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/618073b7ea027551ee5eee0b193d59d5dbdda3a9/README.md",
  "rising": [
    {
      "name": "DuarteSantos8/openGym",
      "url": "https://github.com/DuarteSantos8/openGym",
      "stars": 19718,
      "weeklyGain": 2471,
      "functionZh": "开源健身与体重记录工具，可安排训练计划、记录组数重量、查看训练肌群和进度，并支持手机独立使用或自建同步服务。",
      "reasonZh": "适合把训练历史留在自己掌握的设备上；近期仍更新文档与版本。自建同步需要维护服务器和备份，训练建议与估算指标应结合个人情况判断。",
      "audience": "健身记录、力量训练与自建服务用户"
    },
    {
      "name": "anthropics/knowledge-work-plugins",
      "url": "https://github.com/anthropics/knowledge-work-plugins",
      "stars": 34860,
      "weeklyGain": 1896,
      "functionZh": "面向 Claude Cowork 和 Claude Code 的岗位插件集合，把技能、命令及工具连接组织为营销、销售、数据、产品等工作流程。",
      "reasonZh": "适合参考和定制自己的业务助手；近期仍更新连接组件。需要匹配的 Claude 环境和外部服务权限，插件模板不能保证业务结果，重要输出仍需审核。",
      "audience": "知识工作者、运营与业务流程维护人员"
    },
    {
      "name": "citrolabs/ego-lite",
      "url": "https://github.com/citrolabs/ego-lite",
      "stars": 21786,
      "weeklyGain": 1843,
      "functionZh": "为人与 AI 智能体提供独立工作空间的浏览器，通过配套技能让智能体操作网页，同时使用迁移的登录状态与浏览器资料。",
      "reasonZh": "适合探索浏览器自动化；近期仍有 Beta 发布维护。提供 Windows 和 macOS 客户端，Linux 尚在路线图；迁移账号会扩大智能体可访问范围，应控制授权并检查重要操作。",
      "audience": "网页自动化与 AI 助手工作流用户"
    },
    {
      "name": "vorssaint/vorssaint-utils",
      "url": "https://github.com/vorssaint/vorssaint-utils",
      "stars": 33086,
      "weeklyGain": 1665,
      "functionZh": "macOS 菜单栏工具箱，集合应用音量、系统监测、窗口布局、剪贴板历史和卸载等功能，可按需启用模块。",
      "reasonZh": "适合希望集中管理桌面工具的人；近期仍更新改进记录。要求 Apple Silicon 与 macOS 14 或更新版本，部分功能需要辅助功能或录屏权限，麦克风静音不是隐私隔离保证。",
      "audience": "Apple Silicon Mac 用户与桌面效率爱好者"
    },
    {
      "name": "NVIDIA/auto-ontology",
      "url": "https://github.com/NVIDIA/auto-ontology",
      "stars": 7264,
      "weeklyGain": null,
      "functionZh": "从企业数据与元数据构建语义目录和知识图谱，为自然语言查询、SQL 生成、定义核验及数据来源追溯提供上下文层。",
      "reasonZh": "适合研究跨数据源的智能查询；近期发布版本更新。需要部署数据库和服务并配置模型端点/API 密钥，接入业务数据前应核对权限，不能保证生成查询始终正确。",
      "audience": "数据平台、知识图谱与企业 AI 应用开发者"
    }
  ],
  "established": [
    {
      "name": "mltframework/shotcut",
      "url": "https://github.com/mltframework/shotcut",
      "stars": 15612,
      "weeklyGain": null,
      "functionZh": "免费的跨平台视频编辑器，基于 MLT、FFmpeg 和 Qt 提供桌面视频剪辑环境，可从官方渠道直接下载安装。",
      "reasonZh": "适合制作演示、短片和日常视频；近期仍修复音频混音问题。建议使用稳定版，复杂工程先用实际素材测试，并保存项目和源文件备份。",
      "audience": "视频剪辑入门者、教程与内容创作者"
    },
    {
      "name": "localsend/localsend",
      "url": "https://github.com/localsend/localsend",
      "stars": 97441,
      "weeklyGain": null,
      "functionZh": "在同一局域网的设备之间发送文件和消息，支持 Windows、macOS、Linux、Android 和 iOS，无需第三方中转服务器。",
      "reasonZh": "适合手机与电脑之间快速传照片和资料；近期仍修复桌面兼容问题。设备必须能够在局域网互通，防火墙和访客网络隔离可能影响发现与传输。",
      "audience": "多设备用户、照片与文件传输用户"
    },
    {
      "name": "immich-app/immich",
      "url": "https://github.com/immich-app/immich",
      "stars": 118340,
      "weeklyGain": null,
      "functionZh": "自建照片与视频管理服务，提供手机备份、相册共享、元数据查看、人脸及对象搜索等功能。",
      "reasonZh": "适合集中整理个人或家庭影像；近期持续维护。需要服务器和存储规划，官方提醒采用 3-2-1 备份，不能把单个相册服务当作唯一副本。",
      "audience": "摄影爱好者、家庭相册与 NAS 用户"
    },
    {
      "name": "Kareadita/Kavita",
      "url": "https://github.com/Kareadita/Kavita",
      "stars": 12061,
      "weeklyGain": null,
      "functionZh": "可自建的跨平台阅读服务器，管理 EPUB、PDF、漫画和图片合集，提供网页阅读、搜索、阅读清单及用户权限。",
      "reasonZh": "适合把已有电子书和漫画集中阅读；近期仍有版本更新。项目仍处 Beta，升级前应备份数据库；部分在线元数据等功能属于付费 Kavita+，分享内容需有相应权利。",
      "audience": "电子书、漫画阅读与家庭书库用户"
    },
    {
      "name": "nomacs/nomacs",
      "url": "https://github.com/nomacs/nomacs",
      "stars": 3300,
      "weeklyGain": null,
      "functionZh": "免费的跨平台图片查看器，支持常见图片、RAW 与 PSD 等格式，可用于浏览照片及查看图像信息。",
      "reasonZh": "适合快速查看本地照片与设计文件；近期仍修复文件排序。具体格式和功能取决于安装包及可选组件，应以所用平台稳定版的支持情况为准。",
      "audience": "摄影爱好者、图片整理与设计素材用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-04 08:00:45 北京时间",
  "publishedAtIso": "2026-11-04T00:00:45Z",
  "growthWindow": "2026.10.27—2026.11.01（OpenGithubs 周榜统计区间）",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/618073b7ea027551ee5eee0b193d59d5dbdda3a9/README.md",
  "rising": [
    {
      "name": "unclebob/ub-mode",
      "url": "https://github.com/unclebob/ub-mode",
      "stars": 6784,
      "weeklyGain": 3164,
      "functionZh": "为编程智能体提供工程实践技能，组织从实现、测试到重构的流程，并结合复杂度、重复代码和变异测试等配套检查工具。",
      "reasonZh": "适合希望约束 AI 编程过程、把工作拆成可验证小步骤的人；近期仍有维护。技能和配套工具需分别配置，检查阈值也应结合项目判断，不能替代代码审阅。",
      "audience": "AI 辅助开发、测试与代码质量管理人员"
    },
    {
      "name": "xiaoyang111222/cn-math-taxonomy",
      "url": "https://github.com/xiaoyang111222/cn-math-taxonomy",
      "stars": 6376,
      "weeklyGain": 2703,
      "functionZh": "把中小学及高中多学科知识组织成知识点和先修关系图谱，附题库、在线探索和前置知识诊断演示。",
      "reasonZh": "适合研究知识图谱和学习路径；近期仍补充题目与图示。部分课标映射和题目仍待核验，先修关系需要教师审核，商业使用需另获授权。",
      "audience": "教师、家长与教育应用开发者"
    },
    {
      "name": "NVIDIA/SkillSpector",
      "url": "https://github.com/NVIDIA/SkillSpector",
      "stars": 24208,
      "weeklyGain": 2439,
      "functionZh": "扫描 AI 智能体技能中的危险模式与依赖风险，结合静态分析和可选的模型语义分析，输出风险评分及多种格式报告。",
      "reasonZh": "适合安装第三方技能前进行初筛；近期仍修复分析误报。静态扫描可不调用模型，语义分析需配置服务；报告可能有误报或漏报，不能保证技能绝对安全。",
      "audience": "Codex 等工具用户、技能维护者与安全团队"
    },
    {
      "name": "rddmwmddr/android-ad-cleaner",
      "url": "https://github.com/rddmwmddr/android-ad-cleaner",
      "stars": 6070,
      "weeklyGain": 1851,
      "functionZh": "通过 ADB 和机型适配流程调整安卓系统及应用自带的广告、推荐和营销通知开关，提供 Windows、Mac 桌面客户端及恢复说明。",
      "reasonZh": "适合希望减少手机营销干扰的人；近期发布了兼容性修复。需要开启 USB 调试并核对具体机型，部分适配仍待复测，执行前应保存备份并逐项确认更改。",
      "audience": "国产安卓手机用户与设备维护人员"
    },
    {
      "name": "baidu/Unlimited-OCR",
      "url": "https://github.com/baidu/Unlimited-OCR",
      "stars": 30478,
      "weeklyGain": 1667,
      "functionZh": "提供面向长文档的 OCR 与多页解析模型和推理代码，支持按页序输入图像，利用跨页上下文输出解析结果。",
      "reasonZh": "适合研究长篇扫描件和文档解析；近期仍更新模型资料。示例使用高显存 NVIDIA GPU，属于需要部署的模型项目，识别结果与跨页合并仍需人工核对。",
      "audience": "文档处理、知识库与 OCR 开发者"
    }
  ],
  "established": [
    {
      "name": "musescore/MuseScore",
      "url": "https://github.com/musescore/MuseScore",
      "stars": 15352,
      "weeklyGain": null,
      "functionZh": "开源制谱与作曲软件，可输入和编辑乐谱、播放乐谱，导入导出 MusicXML 和 MIDI，并打印或生成 PDF。",
      "reasonZh": "适合学习制谱、编曲和整理演奏谱；近期仍修复编辑功能。日常使用优先选择官方稳定版，复杂谱面的导入与排版应逐页检查。",
      "audience": "音乐学习者、教师、作曲与编曲人员"
    },
    {
      "name": "LMMS/lmms",
      "url": "https://github.com/LMMS/lmms",
      "stars": 10595,
      "weeklyGain": null,
      "functionZh": "跨平台音乐制作软件，提供钢琴卷帘、节拍编排、歌曲编辑器、混音器及乐器效果插件，用于创作和编排音乐。",
      "reasonZh": "适合尝试电子音乐、节奏和伴奏制作；近期仍有修复提交。插件格式与平台兼容性需核对，想取得稳定效果仍需要学习编曲和混音基础。",
      "audience": "音乐制作入门者与电子音乐创作者"
    },
    {
      "name": "TriliumNext/Trilium",
      "url": "https://github.com/TriliumNext/Trilium",
      "stars": 38691,
      "weeklyGain": null,
      "functionZh": "跨平台层级笔记应用，支持深层树状组织、全文搜索、笔记版本、关系图、画布及自建同步服务，用于构建个人知识库。",
      "reasonZh": "适合长期整理大量关联资料；近期仍有维护。提供中文界面和稳定版，若使用自建同步，需要自行安排服务器、升级与备份。",
      "audience": "个人知识管理、研究笔记与自建服务用户"
    },
    {
      "name": "FreeTubeApp/FreeTube",
      "url": "https://github.com/FreeTubeApp/FreeTube",
      "stars": 22311,
      "weeklyGain": null,
      "functionZh": "面向隐私的桌面 YouTube 播放器，可在不登录账号的情况下管理订阅、播放列表和历史，并将这些记录保存在本机。",
      "reasonZh": "适合希望把观看记录留在本地的人；近期仍维护翻译与程序。项目处于 Beta，依赖第三方提取方式，源站变化可能影响播放，也不能消除视频请求本身的网络可见性。",
      "audience": "YouTube 桌面观看与本地订阅管理用户"
    },
    {
      "name": "files-community/Files",
      "url": "https://github.com/files-community/Files",
      "stars": 46479,
      "weeklyGain": null,
      "functionZh": "为 Windows 提供文件与文件夹管理界面，支持多任务操作、文件标签和系统集成，便于组织日常资料。",
      "reasonZh": "适合想改进文件整理体验的 Windows 用户；近期仍更新依赖。可选 Microsoft Store 购买或官方经典安装程序，预览版与稳定版应按需求区分。",
      "audience": "Windows 文件整理与桌面效率用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-11-02 08:00:06 北京时间",
  "publishedAtIso": "2026-11-02T00:00:06Z",
  "growthWindow": "2026.11.02 Trending 日榜热度参考；OpenGithubs 最新可用周榜仍为 2026.10.20—2026.10.25，未获得本期可靠周增量，均为 null",
  "risingSource": "https://github.com/trending",
  "rising": [
    {
      "name": "cjpais/Handy",
      "url": "https://github.com/cjpais/Handy",
      "stars": 36519,
      "weeklyGain": null,
      "functionZh": "跨平台离线语音转文字工具，按快捷键录音后在本机识别，再把文字输入当前应用，支持 Whisper 等模型。",
      "reasonZh": "适合口述笔记、长文本和面试回答草稿；近期仍修复平台兼容问题。需要麦克风及相关系统权限，准确度和速度受模型、语言与硬件影响；它提供转写，不等于双向语音对话。",
      "audience": "经常口述输入的 Windows、macOS 与 Linux 用户"
    },
    {
      "name": "lightpanda-io/browser",
      "url": "https://github.com/lightpanda-io/browser",
      "stars": 40088,
      "weeklyGain": null,
      "functionZh": "面向 AI 和自动化的无头浏览器，可执行网页脚本、提取内容，并通过 CDP 与自动化客户端连接。",
      "reasonZh": "适合研究网页自动化与内容提取；近期仍有代码维护。Windows 需通过 WSL 使用，网页兼容性应实测；项目方的性能基准不能代表所有网站。",
      "audience": "网页自动化、智能体与数据采集开发者"
    },
    {
      "name": "thedotmack/claude-mem",
      "url": "https://github.com/thedotmack/claude-mem",
      "stars": 109203,
      "weeklyGain": null,
      "functionZh": "自动记录编程智能体会话中的工作观察，压缩并保存为可检索记忆，在后续会话中按需恢复项目上下文。",
      "reasonZh": "适合希望减少跨会话重复说明的人；近期仍有维护。需核对所用工具的集成方式、模型费用和保存范围，不能把项目宣传的额度节省比例当保证。",
      "audience": "长期使用编程智能体的个人与开发团队"
    },
    {
      "name": "kornia/kornia",
      "url": "https://github.com/kornia/kornia",
      "stars": 11772,
      "weeklyGain": null,
      "functionZh": "基于 PyTorch 的可微分计算机视觉库，提供图像变换、数据增强、几何视觉和批处理能力，并可使用 GPU 加速。",
      "reasonZh": "适合把图像处理步骤接入训练和推理流程；近期仍修复几何算法。它是 Python 开发库，需要编程基础，并非直接安装即可修图的桌面软件。",
      "audience": "计算机视觉、影像算法与 AI 开发者"
    },
    {
      "name": "hyprwm/Hyprland",
      "url": "https://github.com/hyprwm/Hyprland",
      "stars": 39355,
      "weeklyGain": null,
      "functionZh": "高度可配置的动态平铺 Wayland 合成器，提供工作区、窗口规则、动画、插件和进程间控制接口。",
      "reasonZh": "适合定制 Linux 桌面与键盘工作流；近期仍持续开发。需要相容的 Linux 图形环境及配置经验，不是 Windows 桌面替换程序。",
      "audience": "Linux 桌面定制与效率工具爱好者"
    }
  ],
  "established": [
    {
      "name": "mpv-player/mpv",
      "url": "https://github.com/mpv-player/mpv",
      "stars": 37663,
      "weeklyGain": null,
      "functionZh": "开源命令行媒体播放器，支持多种音视频格式、字幕、脚本和可调播放参数，可在 Windows、macOS 与 Linux 使用。",
      "reasonZh": "适合希望精细控制播放和复用脚本的人；近期仍维护音频与播放相关代码。界面较简洁，部分硬件解码和低性能设备参数需自行配置。",
      "audience": "影音播放、字幕与脚本工作流用户"
    },
    {
      "name": "notepad-plus-plus/notepad-plus-plus",
      "url": "https://github.com/notepad-plus-plus/notepad-plus-plus",
      "stars": 29759,
      "weeklyGain": null,
      "functionZh": "Windows 文本与源代码编辑器，支持多种编程语言和自然语言文件，可用于编辑文本、查看配置与阅读代码。",
      "reasonZh": "适合日常处理纯文本和配置文件；近期仍改进界面行为。它是文本编辑器，不能替代完整的构建或运行环境，应从官方发布渠道下载安装。",
      "audience": "Windows 文本处理与轻量代码编辑用户"
    },
    {
      "name": "openscad/openscad",
      "url": "https://github.com/openscad/openscad",
      "stars": 10567,
      "weeklyGain": null,
      "functionZh": "通过脚本描述几何形状并生成实体三维 CAD 模型，支持参数化修改、组合几何与二维轮廓挤出，可导入导出 STL 等格式。",
      "reasonZh": "适合制作尺寸明确的零件、可定制模型和三维打印原型；近期仍维护代码与构建。使用方式偏编程，需要学习建模语法并检查最终尺寸。",
      "audience": "参数化建模、三维打印与创客用户"
    },
    {
      "name": "DIYgod/RSSHub",
      "url": "https://github.com/DIYgod/RSSHub",
      "stars": 46753,
      "weeklyGain": null,
      "functionZh": "把多种网站和服务的内容转换成 RSS 订阅源，通过不同路由集中获取更新，也可自行部署实例。",
      "reasonZh": "适合建立信息订阅和阅读流程；近期仍修复路由。各来源可能需要账号、配置或受访问限制，源站变化会影响可用性，应检查所需路由。",
      "audience": "新闻订阅、研究资料收集与自建服务用户"
    },
    {
      "name": "Devolutions/UniGetUI",
      "url": "https://github.com/Devolutions/UniGetUI",
      "stars": 26806,
      "weeklyGain": null,
      "functionZh": "用统一图形界面搜索、安装、升级和卸载多个包管理器的软件，重点支持 Windows，也提供其他系统的构建。",
      "reasonZh": "适合集中管理电脑上的应用；近期仍修复仓库刷新问题。仓库已迁移到 Devolutions，安装包及软件源应核对发布者；不要将第三方同名网站当官方渠道。",
      "audience": "Windows 软件管理与多包管理器用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-30 08:03:54 北京时间",
  "publishedAtIso": "2026-10-30T00:03:54Z",
  "growthWindow": "2026.10.20—2026.10.25（OpenGithubs 最新可用周榜）；2026.10.30 Trending 日榜仅作热度参考，日增量不作周增量",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/0c3c92347fad09a8ba034f6cd55015f0080e0590/README.md",
  "rising": [
    {
      "name": "pbakaus/impeccable",
      "url": "https://github.com/pbakaus/impeccable",
      "stars": 95269,
      "weeklyGain": null,
      "functionZh": "供 Codex 等编程智能体使用的界面设计技能，提供布局、排版、打磨、审计等命令，并用确定性规则检查常见设计问题。",
      "reasonZh": "适合对已有网页逐块改进；近期仍有修复提交。技能能给出设计方向和检查结果，不能替代真实设备上的功能与可用性验收。",
      "audience": "使用编程智能体制作网页的开发者与设计者"
    },
    {
      "name": "JetBrains/thinkrail",
      "url": "https://github.com/JetBrains/thinkrail",
      "stars": 5988,
      "weeklyGain": null,
      "functionZh": "JetBrains 孵化中的智能体 IDE，围绕 pi 提供编辑器、终端、独立工作区、Git 变更审阅及随项目维护的规格文档。",
      "reasonZh": "适合希望在图形界面组织智能体开发任务的人；近期持续开发。项目仍处孵化阶段，模型服务与凭据需自行配置，应先用小项目评估稳定性。",
      "audience": "AI 辅助开发与项目维护人员"
    },
    {
      "name": "nightly-labs/openbot",
      "url": "https://github.com/nightly-labs/openbot",
      "stars": 3859,
      "weeklyGain": null,
      "functionZh": "本地优先的桌面智能体工作区，为 Codex、Claude 等工具提供独立会话、任务队列、文件交换、内置浏览器和智能体间通信。",
      "reasonZh": "适合管理多个持续工作的助手；近期仍有更新，提供 Windows 安装包。当前是开发预览，智能体可在较高权限下执行操作，许可也有非商业限制，试用前需认真核对。",
      "audience": "多智能体工作流探索者与开发者"
    },
    {
      "name": "Donchitos/Claude-Code-Game-Studios",
      "url": "https://github.com/Donchitos/Claude-Code-Game-Studios",
      "stars": 29148,
      "weeklyGain": null,
      "functionZh": "为 Claude Code 配置游戏工作室式分工，包含设计、程序、美术、音频和测试等角色，以及从策划到交付的技能、模板和检查流程。",
      "reasonZh": "适合独立游戏开发者参考如何组织 AI 协作；近期发布了流程重构版本。它是工作流配置，需要配合实际引擎、素材和测试，不能保证自动完成或交付游戏。",
      "audience": "独立游戏开发者与 AI 协作流程研究者"
    },
    {
      "name": "hypit-ai/hypit",
      "url": "https://github.com/hypit-ai/hypit",
      "stars": 26493,
      "weeklyGain": 2341,
      "functionZh": "让编程智能体用可编辑工作流制作视频，可从文字或模板开始，编排字幕、素材、动态图形和效果，并渲染成片。",
      "reasonZh": "适合尝试可重复的视频制作流程；近期仍有维护记录。生成模型是可选项，智能体及外部模型服务可能收费；参考素材和人物形象应取得相应授权，不应把宣传播放量当效果保证。",
      "audience": "视频创作者、营销素材制作与自动化开发者"
    }
  ],
  "established": [
    {
      "name": "blender/blender",
      "url": "https://github.com/blender/blender",
      "stars": 21420,
      "weeklyGain": null,
      "functionZh": "免费的三维创作套件，覆盖建模、骨骼绑定、动画、模拟、渲染、合成、运动跟踪和视频编辑等流程。",
      "reasonZh": "适合制作三维作品、产品展示和动画；官方 GitHub 镜像近期仍同步开发提交。功能广、学习成本较高，建议从单个小作品入门并优先使用稳定版。",
      "audience": "三维设计、动画与视觉内容创作者"
    },
    {
      "name": "gchq/CyberChef",
      "url": "https://github.com/gchq/CyberChef",
      "stars": 36250,
      "weeklyGain": null,
      "functionZh": "在浏览器中通过拖放步骤处理文本和文件，支持编码转换、哈希校验、压缩解压及多种数据解析，并可保存处理配方。",
      "reasonZh": "适合查看编码内容、转换数据和复用处理步骤；近期仍更新依赖。可自行部署，敏感数据应在可信环境处理，加密操作也需使用正确的算法和参数。",
      "audience": "开发者、数据整理与技术分析人员"
    },
    {
      "name": "ShareX/ShareX",
      "url": "https://github.com/ShareX/ShareX",
      "stars": 40510,
      "weeklyGain": null,
      "functionZh": "Windows 截图、录屏和文件分享工具，支持滚动截图、标注、GIF、OCR、颜色拾取以及按快捷键执行的捕获后处理流程。",
      "reasonZh": "适合写教程、反馈问题和录制短演示；近期仍改进界面。可只保存到本地，启用自动上传前应核对目标服务及截图中的隐私信息。",
      "audience": "Windows 用户、内容作者与技术支持人员"
    },
    {
      "name": "actualbudget/actual",
      "url": "https://github.com/actualbudget/actual",
      "stars": 29862,
      "weeklyGain": null,
      "functionZh": "本地优先的个人预算工具，支持记账、信封预算法和跨设备同步，可使用桌面应用、自建服务或第三方托管。",
      "reasonZh": "适合整理家庭收支和持续跟踪预算；近期仍修复交互问题。开源应用本身免费，选择托管服务仍可能收费，记账资料需要备份。",
      "audience": "个人与家庭预算管理用户"
    },
    {
      "name": "ente/ente",
      "url": "https://github.com/ente/ente",
      "stars": 29746,
      "weeklyGain": null,
      "functionZh": "提供端到端加密的跨平台应用与服务源码，包括照片备份管理、两步验证器和重要资料保管工具，也支持自建部署。",
      "reasonZh": "适合重视照片和账号资料隐私、需要跨设备使用的人；近期仍改进照片命令行功能。各产品收费与额度不同，云照片服务和自建运维都应提前评估成本及恢复方式。",
      "audience": "照片备份、两步验证与隐私管理用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-28 08:00:05 北京时间",
  "publishedAtIso": "2026-10-28T00:00:05Z",
  "growthWindow": "2026.10.20—2026.10.25（OpenGithubs 周榜）；2026.10.28 Trending 日榜仅作热度参考，日增量不作周增量",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/0c3c92347fad09a8ba034f6cd55015f0080e0590/README.md",
  "rising": [
    {
      "name": "gitroomhq/postiz-app",
      "url": "https://github.com/gitroomhq/postiz-app",
      "stars": 39347,
      "weeklyGain": null,
      "functionZh": "社交媒体内容管理平台，可安排多平台发帖、自动化发布流程并分析内容表现，提供自建版和托管服务。",
      "reasonZh": "适合集中管理海外内容渠道；近期仍有安全修复。自建部署需配置各平台授权，不能据此认定支持微信公众号或小红书，使用前应核对平台接口和部署版本。",
      "audience": "内容创作者、社媒运营与自动化团队"
    },
    {
      "name": "HKUDS/DeepTutor",
      "url": "https://github.com/HKUDS/DeepTutor",
      "stars": 45826,
      "weeklyGain": null,
      "functionZh": "可自建的 AI 学习工作区，把资料知识库、问答、练习题、引导学习、阅读与可视化串成同一套学习流程。",
      "reasonZh": "适合围绕自己的教材建立学习辅助系统；近期发布了学习路径和恢复能力更新。需配置模型服务，部分功能还需检索或嵌入服务，生成答案应对照原资料复核。",
      "audience": "自主学习者、教师与教育应用开发者"
    },
    {
      "name": "Nutlope/hallmark",
      "url": "https://github.com/Nutlope/hallmark",
      "stars": 38948,
      "weeklyGain": null,
      "functionZh": "供 Codex、Claude Code 等编程智能体使用的网页设计技能，包含主题、页面改版与审计流程，并在浏览器检查布局和可用性。",
      "reasonZh": "适合改善 AI 生成页面的重复模板感；近期仍有主题与修复更新。它提供设计指令和检查流程，最终效果仍需结合真实内容与项目功能验收。",
      "audience": "使用编程智能体制作网站的开发者与设计者"
    },
    {
      "name": "HeyPuter/everything",
      "url": "https://github.com/HeyPuter/everything",
      "stars": 4396,
      "weeklyGain": 1781,
      "functionZh": "集中开发多个开源网页应用，涵盖文档、表格、协作、创作等领域，部分应用附在线演示和独立源码入口。",
      "reasonZh": "适合寻找可运行原型或学习完整应用实现；近期仍更新表格功能。各应用成熟度不同，不能把整体目标当成已具备商业软件的全部能力，试用前需核对具体子项目。",
      "audience": "开源办公工具探索者与网页应用开发者"
    },
    {
      "name": "ly05010419/MacNativeGames",
      "url": "https://github.com/ly05010419/MacNativeGames",
      "stars": 6028,
      "weeklyGain": 2416,
      "functionZh": "研究在 Apple 芯片设备上直接运行自备 Switch 游戏 ARM64 代码，并将 NVN 图形接口映射到 Metal，提供实验与构建记录。",
      "reasonZh": "适合研究游戏图形兼容与移植；近期持续补充着色器兼容记录。项目不包含游戏内容，需自备游戏及设备导出的文件，不同游戏和系统版本的支持程度不同。",
      "audience": "Apple 芯片用户与游戏兼容技术研究者"
    }
  ],
  "established": [
    {
      "name": "darktable-org/darktable",
      "url": "https://github.com/darktable-org/darktable",
      "stars": 13345,
      "weeklyGain": null,
      "functionZh": "开源摄影工作流与非破坏性 RAW 处理工具，可管理数码底片、调整影像并导出成片，原始文件可保留。",
      "reasonZh": "适合系统学习摄影后期和批量处理照片；近期仍有维护提交，提供 Windows 等平台版本。操作方式有学习门槛，速度取决于硬件与所用处理模块。",
      "audience": "摄影爱好者、人像拍摄与 RAW 后期用户"
    },
    {
      "name": "HandBrake/HandBrake",
      "url": "https://github.com/HandBrake/HandBrake",
      "stars": 24805,
      "weeklyGain": null,
      "functionZh": "跨平台视频转码工具，把已有视频转换为 MP4、MKV 或 WebM 等格式，便于在电脑、手机、电视及网页播放。",
      "reasonZh": "适合整理手机视频、录屏和交付素材；近期仍改进 Windows 界面。转码画质、体积和耗时存在取舍，建议保留原片再选择参数。",
      "audience": "视频创作者与个人影像管理用户"
    },
    {
      "name": "ankitects/anki",
      "url": "https://github.com/ankitects/anki",
      "stars": 32342,
      "weeklyGain": null,
      "functionZh": "采用间隔重复方法的记忆卡片程序，按复习计划反复呈现学习内容，仓库提供桌面版源码与开发说明。",
      "reasonZh": "适合长期记忆词汇、知识点和面试材料；近期仍更新依赖。复习效果依赖卡片质量和持续使用，应把复杂知识拆成清晰、可检验的小问题。",
      "audience": "语言学习者、考试备考与面试练习者"
    },
    {
      "name": "laurent22/joplin",
      "url": "https://github.com/laurent22/joplin",
      "stars": 56908,
      "weeklyGain": null,
      "functionZh": "以本地优先方式保存 Markdown 笔记和待办，支持笔记本、标签、全文搜索、网页剪藏及多设备同步，可启用端到端加密。",
      "reasonZh": "适合建立个人笔记系统并在 Windows 和手机间使用；近期仍有维护提交。需自行选择同步服务并配置加密与备份，云服务费用取决于所选方案。",
      "audience": "个人知识管理与跨设备笔记用户"
    },
    {
      "name": "qbittorrent/qBittorrent",
      "url": "https://github.com/qbittorrent/qBittorrent",
      "stars": 41168,
      "weeklyGain": null,
      "functionZh": "基于 Qt 和 libtorrent 的开源 BitTorrent 客户端，用于管理种子下载与文件分享，提供图形界面和多语言支持。",
      "reasonZh": "适合分发或下载获授权的大型文件；近期仍维护构建流程。实际速度取决于可用节点与网络，应从官方渠道获取程序并核对来源。",
      "audience": "需要 BitTorrent 文件传输的个人与技术用户"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-26 08:06:56 北京时间",
  "publishedAtIso": "2026-10-26T08:06:56+08:00",
  "growthWindow": "2026.10.20—2026.10.25（OpenGithubs 周榜统计区间）",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank/blob/0c3c92347fad09a8ba034f6cd55015f0080e0590/README.md",
  "rising": [
    {
      "name": "deepseek-ai/DeepInfer",
      "url": "https://github.com/deepseek-ai/DeepInfer",
      "stars": 22386,
      "weeklyGain": 9823,
      "functionZh": "为 DeepSeek 模型提供高性能离线推理框架，包含并行执行、异步调度、结构化输出和确定性采样等能力。",
      "reasonZh": "适合研究大规模推理基础设施；近期仍有修复提交。目前支持特定高端 GPU/NPU，完整在线服务还需补齐缓存、负载均衡等组件，普通 Windows 电脑不适合直接运行。",
      "audience": "模型部署与推理基础设施开发者"
    },
    {
      "name": "akitaonrails/ai-memory",
      "url": "https://github.com/akitaonrails/ai-memory",
      "stars": 13513,
      "weeklyGain": 3408,
      "functionZh": "为 Codex、Claude Code 等编程智能体提供共享长期记忆和任务交接，把项目经验保存为可检索、可版本管理的 Markdown。",
      "reasonZh": "适合跨工具或跨设备接续项目，默认基础流程无需模型 API；近期持续维护。Windows 原生支持仍标为实验性，WSL2 路线更成熟，记忆服务需自行维护。",
      "audience": "经常切换编程智能体的个人与团队"
    },
    {
      "name": "pengchujin/aerial-tv",
      "url": "https://github.com/pengchujin/aerial-tv",
      "stars": 4979,
      "weeklyGain": 2316,
      "functionZh": "为 Android 电视、盒子和投影仪提供简洁桌面，支持应用整理、手机配置、壁纸和航拍屏保。",
      "reasonZh": "适合想减少首页推荐干扰的人；近期仍更新机型适配。需按机型开启 ADB 并设置桌面接管，有兼容性限制，固件开机广告不能因此去除。",
      "audience": "Android 电视与投影仪用户"
    },
    {
      "name": "withmarbleapp/os-taxonomy",
      "url": "https://github.com/withmarbleapp/os-taxonomy",
      "stars": 7355,
      "weeklyGain": 2026,
      "functionZh": "把小学阶段知识拆成细粒度主题和先修关系，提供 JSON 数据、课程标准映射与部分教学建议，并附交互学习内容制作技能。",
      "reasonZh": "适合构建学习路径、课程图谱和教学原型；近期有课程映射更新。部分内容由智能体编写，覆盖与证据均有限，需教师复核并遵守各层数据许可。",
      "audience": "教育开发者、课程设计者与教师"
    },
    {
      "name": "NVIDIA/OpenShell",
      "url": "https://github.com/NVIDIA/OpenShell",
      "stars": 19860,
      "weeklyGain": 2839,
      "functionZh": "为自主 AI 智能体提供隔离运行环境，按策略限制文件、网络与系统调用，并通过受控接口使用凭据。",
      "reasonZh": "适合需要管理智能体工具权限的开发团队；近期仍有维护提交。需要容器或虚拟化环境，Windows WSL2 支持仍属实验性，安全策略需结合实际环境配置。",
      "audience": "智能体平台与安全基础设施开发者"
    }
  ],
  "established": [
    {
      "name": "kovidgoyal/calibre",
      "url": "https://github.com/kovidgoyal/calibre",
      "stars": 26251,
      "weeklyGain": null,
      "functionZh": "跨平台电子书管理器，可整理书库、查看、编辑和转换多种电子书格式，并与阅读设备传输内容、获取书籍元数据。",
      "reasonZh": "适合电子书多、格式杂或使用多个阅读设备的人；近期仍修复电子书文件处理问题，Windows、macOS 和 Linux 均可使用。",
      "audience": "电子书读者与个人书库管理者"
    },
    {
      "name": "FreeCAD/FreeCAD",
      "url": "https://github.com/FreeCAD/FreeCAD",
      "stars": 34775,
      "weeklyGain": null,
      "functionZh": "跨平台参数化三维建模工具，可通过带约束的二维草图建立模型，调整尺寸参数，并从三维模型生成工程图。",
      "reasonZh": "适合设计零件、产品原型和学习 CAD；近期仍有工程图修复提交。提供稳定版安装包，参数建模有学习门槛，正式制造前需核对尺寸与导出结果。",
      "audience": "机械设计、三维打印与工程学习者"
    },
    {
      "name": "audacity/audacity",
      "url": "https://github.com/audacity/audacity",
      "stars": 18831,
      "weeklyGain": null,
      "functionZh": "跨平台多轨音频编辑与录音软件，可用于录制声音、编排多段音轨和编辑音频素材。",
      "reasonZh": "适合录制口述、访谈、播客和整理音频；近期仍有开发提交。主分支正在进行 Audacity 4 的界面与架构改造，日常使用优先选择官方稳定发行版。",
      "audience": "播客、录音与音频内容创作者"
    },
    {
      "name": "rclone/rclone",
      "url": "https://github.com/rclone/rclone",
      "stars": 60541,
      "weeklyGain": null,
      "functionZh": "在本机与多种网盘、对象存储之间复制或同步文件和目录，可连接 OneDrive、Google Drive、S3 等存储。",
      "reasonZh": "适合跨云搬运和自动备份；近期仍修复存储服务行为。它主要通过命令行使用，首次同步应检查方向和删除规则，避免误删目标文件。",
      "audience": "多网盘用户、备份与系统管理人员"
    },
    {
      "name": "paperless-ngx/paperless-ngx",
      "url": "https://github.com/paperless-ngx/paperless-ngx",
      "stars": 47096,
      "weeklyGain": null,
      "functionZh": "可自行部署的文档管理系统，把扫描件等纸质资料整理成可搜索的在线档案，提供集中归档与检索界面。",
      "reasonZh": "适合积累发票、合同和扫描件的个人或团队；近期仍有维护提交，可通过 Docker Compose 部署。敏感资料需使用可信主机并建立备份，文件并非默认加密存储。",
      "audience": "个人资料归档与小团队文档管理"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-23 09:33 北京时间",
  "publishedAtIso": "2026-10-23T01:33:00Z",
  "growthWindow": "2026.10.13—2026.10.18",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "Gathin23/cleanyourtv",
      "url": "https://github.com/Gathin23/cleanyourtv",
      "stars": 24206,
      "weeklyGain": null,
      "functionZh": "通过局域网连接 Android TV 或 Google TV，备份原有设置、停用广告和预装服务，并安装简洁的电视桌面；提供恢复方法。",
      "reasonZh": "适合想清理电视首页广告的人；会更改电视的应用状态和默认桌面，先核对支持的机型并保存备份。",
      "audience": "Android TV 与 Google TV 用户"
    },
    {
      "name": "lyogavin/airllm",
      "url": "https://github.com/lyogavin/airllm",
      "stars": 40342,
      "weeklyGain": 3384,
      "functionZh": "用逐层加载方式降低大语言模型推理时占用的显存，让较小显卡也能尝试运行大型模型，并提供 Python 示例。",
      "reasonZh": "显存门槛降低对本地模型实验有用；模型文件仍可能占用大量磁盘，速度与可运行性取决于机器配置。",
      "audience": "本地 AI 模型研究与开发"
    },
    {
      "name": "storytold/cadcraft",
      "url": "https://github.com/storytold/cadcraft",
      "stars": 6472,
      "weeklyGain": 2948,
      "functionZh": "用 Rust 开发的开源 CAD 绘图应用，支持图层、标注、对象捕捉及 DXF 读写，可在 Windows 等系统运行。",
      "reasonZh": "提供可体验的传统 CAD 操作流程，也支持智能体通过命令控制绘图；项目仍处早期开发，正式生产图纸应核对兼容性。",
      "audience": "制图、建筑与机械设计爱好者"
    },
    {
      "name": "microsoft/mxc",
      "url": "https://github.com/microsoft/mxc",
      "stars": 2963,
      "weeklyGain": null,
      "functionZh": "微软开源的跨平台隔离执行组件，可为应用运行模型生成的代码、插件和工具设置文件、网络等权限，并提供多种沙箱后端。",
      "reasonZh": "适合正在开发 AI 智能体或插件执行环境的人；这是开发组件，需要通过 SDK 集成，不是给普通用户直接安装的桌面应用。",
      "audience": "AI 工具与安全沙箱开发者"
    },
    {
      "name": "storytold/gridcraft",
      "url": "https://github.com/storytold/gridcraft",
      "stars": 6258,
      "weeklyGain": 2719,
      "functionZh": "用 Rust 开发的开源电子表格应用，提供公式、图表、数据透视表等功能，可在 Windows 等系统运行。",
      "reasonZh": "适合关注可由智能体控制的表格工具的人；项目较新，复杂 Excel 文件的兼容性仍需自行测试。",
      "audience": "表格分析与开源办公"
    }
  ],
  "established": [
    {
      "name": "microsoft/markitdown",
      "url": "https://github.com/microsoft/markitdown",
      "stars": 191670,
      "weeklyGain": null,
      "functionZh": "把 PDF、Word、Excel、PPT、网页等内容转换为 Markdown，尽量保留标题、列表、表格与链接，方便交给 AI 分析。",
      "reasonZh": "适合批量整理资料或建立知识库；转换目标是机器可读文本，复杂排版未必能原样呈现。",
      "audience": "资料整理与 AI 文档处理"
    },
    {
      "name": "microsoft/terminal",
      "url": "https://github.com/microsoft/terminal",
      "stars": 105221,
      "weeklyGain": null,
      "functionZh": "微软维护的 Windows 终端程序，可在同一窗口使用 PowerShell、命令提示符和 WSL，并支持标签页与自定义外观。",
      "reasonZh": "Windows 用户可从 Microsoft Store 安装并自动更新；经常操作命令行时更方便管理多个会话。",
      "audience": "Windows 开发与系统管理"
    },
    {
      "name": "usememos/memos",
      "url": "https://github.com/usememos/memos",
      "stars": 64005,
      "weeklyGain": null,
      "functionZh": "可自行部署的轻量笔记应用，按时间线记录想法，支持 Markdown、标签、搜索和自主控制分享范围。",
      "reasonZh": "适合想长期保存零散笔记、自己管理数据的人；需要自行部署和备份，仓库提供体验站点。",
      "audience": "个人笔记与自建服务"
    },
    {
      "name": "n8n-io/n8n",
      "url": "https://github.com/n8n-io/n8n",
      "stars": 208350,
      "weeklyGain": null,
      "functionZh": "用可视化流程把应用、数据源和 AI 模型连接起来，构建自动通知、数据同步和多步骤智能体工作流；支持自建部署。",
      "reasonZh": "大量现成集成和模板便于把重复工作自动化；源代码可见，但采用公平代码许可证，商用前应查看许可条件。",
      "audience": "工作流自动化与 AI 应用"
    },
    {
      "name": "AppFlowy-IO/AppFlowy",
      "url": "https://github.com/AppFlowy-IO/AppFlowy",
      "stars": 77664,
      "weeklyGain": null,
      "functionZh": "跨平台笔记与协作工作区，提供文档、数据库、任务看板和 AI 功能，可下载 Windows 桌面版或自行部署。",
      "reasonZh": "适合想集中管理资料和项目、希望掌握数据存放方式的人；自建团队服务仍需要维护。",
      "audience": "知识管理与团队协作"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-21 13:20 北京时间",
  "publishedAtIso": "2026-10-21T05:20:00Z",
  "growthWindow": "2026.10.13—2026.10.18",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "wheresryan22/anatomy",
      "url": "https://github.com/wheresryan22/anatomy",
      "stars": 17769,
      "weeklyGain": 11839,
      "functionZh": "供 Codex 等编程智能体使用的绘图技能，可根据技术概念制作可交互的等距插画，输出 SVG、独立网页，并可加入 WebGL 动效。",
      "reasonZh": "适合把抽象机制变成可操作的教学图；仓库附有可直接打开的示例，便于先判断效果再安装。",
      "audience": "技术讲解、教育和产品展示"
    },
    {
      "name": "storytold/wordcraft",
      "url": "https://github.com/storytold/wordcraft",
      "stars": 15122,
      "weeklyGain": 10884,
      "functionZh": "用 Rust 从零实现的开源文字处理项目，目标是提供类似 Word 的文档编辑体验。",
      "reasonZh": "在本周 GitHub 增长榜位居前列，适合关注开源文档工具的人；项目仍较新，复杂文档兼容性需自行验证。",
      "audience": "文档编辑与开源办公"
    },
    {
      "name": "mksglu/context-mode",
      "url": "https://github.com/mksglu/context-mode",
      "stars": 31420,
      "weeklyGain": 4273,
      "functionZh": "通过 MCP 与钩子把大量工具输出先在沙箱处理，提炼必要信息再交给编程智能体，并保存会话记忆。",
      "reasonZh": "长时间处理日志、网页和仓库资料时，可能减少无关内容占用上下文；节省比例是项目方报告，实际效果应自行验证。",
      "audience": "经常用 AI 智能体处理大项目的开发者"
    },
    {
      "name": "ARahim3/DigUp",
      "url": "https://github.com/ARahim3/DigUp",
      "stars": 5260,
      "weeklyGain": 2214,
      "functionZh": "在本机索引照片、PDF、文档、录音、视频和代码后，可用自然语言搜索内容，并跳到相关文件或片段；提供 Windows 测试版。",
      "reasonZh": "适合找忘了文件名的资料，索引在本地进行；Windows 版仍是测试版，建议先用非重要文件夹体验。",
      "audience": "文件多、需要跨格式检索的 Windows 用户"
    },
    {
      "name": "vercel-labs/skills",
      "url": "https://github.com/vercel-labs/skills",
      "stars": 35874,
      "weeklyGain": 1703,
      "functionZh": "提供搜索、安装、使用和更新智能体技能的命令行工具，支持 Codex、Claude Code、OpenCode 等多种开发工具。",
      "reasonZh": "能集中发现和管理可复用技能，适合先查看技能内容，再按项目需要安装；安装操作会将第三方指令带入智能体工作流。",
      "audience": "使用 Codex 等编程智能体的人"
    }
  ],
  "established": [
    {
      "name": "EbookFoundation/free-programming-books",
      "url": "https://github.com/EbookFoundation/free-programming-books",
      "stars": 399706,
      "weeklyGain": null,
      "functionZh": "按语言和主题整理免费编程书籍、课程及其他学习资源，包含中文资源目录。",
      "reasonZh": "适合按主题建立学习路径，直接访问原始资源；这是资源索引，具体内容质量仍需按个人目标挑选。",
      "audience": "自学编程与查找免费教材的人"
    },
    {
      "name": "Stirling-Tools/Stirling-PDF",
      "url": "https://github.com/Stirling-Tools/Stirling-PDF",
      "stars": 94644,
      "weeklyGain": null,
      "functionZh": "可作为桌面应用或自建网页服务使用的 PDF 工具，支持合并、拆分、转换、OCR、签名和自动化处理。",
      "reasonZh": "处理 PDF 的常见功能集中在一个项目里；本地或自建部署有利于避免把文件上传到陌生在线网站。",
      "audience": "经常处理 PDF 文件的个人和团队"
    },
    {
      "name": "ollama/ollama",
      "url": "https://github.com/ollama/ollama",
      "stars": 184097,
      "weeklyGain": null,
      "functionZh": "在 Windows 等系统上下载并运行开放模型，提供命令行、编程接口和与 Codex 等工具的集成。",
      "reasonZh": "适合在自己的电脑上试用和接入模型；运行速度、可用模型大小仍取决于电脑硬件。",
      "audience": "想体验本地 AI 模型的用户与开发者"
    },
    {
      "name": "rustdesk/rustdesk",
      "url": "https://github.com/rustdesk/rustdesk",
      "stars": 126474,
      "weeklyGain": null,
      "functionZh": "开源远程桌面应用，支持 Windows、macOS、Linux 和移动设备，并可自行部署中继服务器。",
      "reasonZh": "适合需要跨设备远程协助或控制自己电脑的人；若自建服务器，需要注意访问权限与网络安全配置。",
      "audience": "远程桌面与设备管理"
    },
    {
      "name": "ggml-org/llama.cpp",
      "url": "https://github.com/ggml-org/llama.cpp",
      "stars": 131870,
      "weeklyGain": null,
      "functionZh": "在本地运行大语言模型的 C/C++ 推理项目，支持多种模型格式与硬件加速方式。",
      "reasonZh": "是了解本地模型运行机制和构建自有推理服务的成熟基础项目；实际速度取决于设备与模型大小。",
      "audience": "本地 AI 与模型部署"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-16 10:53 北京时间",
  "publishedAtIso": "2026-10-16T02:53:00Z",
  "growthWindow": "2026.10.06—2026.10.11",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "morluto/rea",
      "url": "https://github.com/morluto/rea",
      "stars": 273146,
      "weeklyGain": null,
      "functionZh": "让编程智能体分析应用行为、网页、JavaScript 程序和原生二进制文件，结合本地工具给出逆向分析结论及证据。",
      "reasonZh": "把行为观察和代码层面的分析串成一套可追溯流程；适合研究自己有权分析的软件，结论仍需人工复核。",
      "audience": "软件分析与开发"
    },
    {
      "name": "cathrynlavery/diagram-design",
      "url": "https://github.com/cathrynlavery/diagram-design",
      "stars": 55979,
      "weeklyGain": null,
      "functionZh": "为 Codex 等智能体提供画图技能，可按文字需求生成架构图、流程图等多种图表，输出可直接打开的 HTML 与 SVG。",
      "reasonZh": "图表可以按品牌配色制作，并作为独立文件继续修改，适合写产品文档、方案和技术说明。",
      "audience": "文档与可视化"
    },
    {
      "name": "heygen-com/hyperframes",
      "url": "https://github.com/heygen-com/hyperframes",
      "stars": 64635,
      "weeklyGain": null,
      "functionZh": "用 HTML、CSS、媒体素材和可控制时间的动画制作视频，再在本地渲染为 MP4；提供命令行与智能体技能。",
      "reasonZh": "把视频制作变成可编辑、可重复渲染的代码流程，适合批量制作演示、教程或数据动画。",
      "audience": "视频制作与自动化"
    },
    {
      "name": "tashfeenahmed/freellmapi",
      "url": "https://github.com/tashfeenahmed/freellmapi",
      "stars": 35811,
      "weeklyGain": 2502,
      "functionZh": "把多个模型服务商的免费额度和自定义兼容接口汇集到一个 API，提供模型路由、故障切换与密钥加密存储。",
      "reasonZh": "适合试验不同模型并减少接口切换；实际免费额度取决于各服务商，实时模型目录属于付费功能。",
      "audience": "AI 模型试验"
    }
  ],
  "established": [
    {
      "name": "home-assistant/core",
      "url": "https://github.com/home-assistant/core",
      "stars": 91541,
      "weeklyGain": null,
      "functionZh": "可在家中服务器或树莓派上运行的智能家居平台，把不同品牌设备接入统一界面并设置自动化。",
      "reasonZh": "强调本地控制和隐私，适合已经有多种智能设备、想统一管理并减少对厂商云端依赖的人。",
      "audience": "智能家居"
    },
    {
      "name": "microsoft/winget-cli",
      "url": "https://github.com/microsoft/winget-cli",
      "stars": 26506,
      "weeklyGain": null,
      "functionZh": "微软的 Windows 软件包管理器命令行，可搜索、安装、升级和卸载应用，也能用于批量配置电脑。",
      "reasonZh": "Windows 用户可直接用它更新常用软件；仓库有官方安装说明和持续维护的客户端。",
      "audience": "Windows 软件管理"
    },
    {
      "name": "keepassxreboot/keepassxc",
      "url": "https://github.com/keepassxreboot/keepassxc",
      "stars": 29251,
      "weeklyGain": null,
      "functionZh": "跨平台密码管理器，把密码、网址、附件和笔记保存在本地加密数据库中，并提供密码生成与搜索。",
      "reasonZh": "适合希望自行掌握密码库文件位置和备份方式的人，Windows 上有现成安装包与入门文档。",
      "audience": "密码与隐私"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-14 12:16 北京时间",
  "publishedAtIso": "2026-10-14T04:16:00Z",
  "growthWindow": "2026.10.06—2026.10.11",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "boykopovar/AnyPS5",
      "url": "https://github.com/boykopovar/AnyPS5",
      "stars": 35608,
      "weeklyGain": 22512,
      "functionZh": "研究将 PS5 可执行文件转换为可在 Windows 或 Linux 运行的程序，并实现所需的系统库；项目提供兼容性记录和使用说明。",
      "reasonZh": "它探索了游戏跨平台运行的另一条技术路径，但兼容性仍在完善，适合关注底层技术的人跟进进展。",
      "audience": "游戏技术与兼容性研究"
    },
    {
      "name": "rehan-remade/universal-modder",
      "url": "https://github.com/rehan-remade/universal-modder",
      "stars": 7436,
      "weeklyGain": 3777,
      "functionZh": "为 Codex 等编程智能体提供游戏模组制作流程，协助分析游戏文件、修改资源、生成素材并测试结果。",
      "reasonZh": "把零散的逆向分析和素材修改步骤组织成可复用流程，适合有技术基础的模组作者试用。",
      "audience": "游戏模组开发"
    },
    {
      "name": "CopilotKit/OpenDots",
      "url": "https://github.com/CopilotKit/OpenDots",
      "stars": 5223,
      "weeklyGain": 2346,
      "functionZh": "可自行搭建的智能体工作空间模板，支持持续任务、工具调用、隔离运行环境，以及页面和外部消息入口。",
      "reasonZh": "适合参考完整智能体产品如何串起任务、界面和工具；项目仍处早期，部署前需看清所依赖的服务配置。",
      "audience": "智能体应用开发"
    },
    {
      "name": "NandhaKishorM/laya",
      "url": "https://github.com/NandhaKishorM/laya",
      "stars": 32789,
      "weeklyGain": 1704,
      "functionZh": "多语言文本判断与分类工具，可按预设选项返回类别、评分或是非答案，并提供 Python、HTTP 和 MCP 接口。",
      "reasonZh": "输出结构明确，容易接入自动化流程；适合需要批量分流、审核或标签判断的人先用自己的数据评估。",
      "audience": "文本处理与自动化"
    }
  ],
  "established": [
    {
      "name": "ventoy/Ventoy",
      "url": "https://github.com/ventoy/Ventoy",
      "stars": 80014,
      "weeklyGain": null,
      "functionZh": "把多个 ISO、WIM 等系统镜像直接放进 U 盘，开机时从菜单选择要启动的镜像，无须每换一个镜像就重做启动盘。",
      "reasonZh": "装机、系统维护和故障排查时非常省事，尤其适合经常携带多个安装或救援镜像的人。",
      "audience": "Windows 装机与系统维护"
    },
    {
      "name": "syncthing/syncthing",
      "url": "https://github.com/syncthing/syncthing",
      "stars": 89373,
      "weeklyGain": null,
      "functionZh": "在多台设备之间持续同步指定文件夹，设备彼此连接，并可由自己控制数据存放位置。",
      "reasonZh": "适合希望跨电脑同步资料、又想掌握文件副本和同步范围的人；可先用非关键文件夹试用。",
      "audience": "多设备文件同步"
    },
    {
      "name": "godotengine/godot",
      "url": "https://github.com/godotengine/godot",
      "stars": 118476,
      "weeklyGain": null,
      "functionZh": "开源的二维与三维游戏开发引擎，提供场景编辑器、脚本和跨平台导出能力。",
      "reasonZh": "文档、社区和项目生态成熟，适合用小型游戏或交互原型验证创意，也便于查看引擎源码。",
      "audience": "游戏与交互开发"
    }
  ]
},
{
  "title": "GitHub 使用",
  "publishedAt": "2026-10-12 22:49 北京时间",
  "publishedAtIso": "2026-10-12T14:49:00Z",
  "growthWindow": "2026.10.06—2026.10.11",
  "risingSource": "https://github.com/OpenGithubs/github-weekly-rank",
  "rising": [
    {
      "name": "storytold/artcraft",
      "url": "https://github.com/storytold/artcraft",
      "stars": 20389,
      "weeklyGain": 6359,
      "functionZh": "面向创作者的图像与视频工作台，可在二维画布和三维场景里安排构图、人物与镜头，再调用不同模型生成或修改素材。",
      "reasonZh": "比单纯输入提示词多了可视化编排，适合需要反复调整画面、保持场景一致性的设计与视频工作。",
      "audience": "图像与视频创作"
    },
    {
      "name": "cloudflare/security-audit-skill",
      "url": "https://github.com/cloudflare/security-audit-skill",
      "stars": 28603,
      "weeklyGain": 3637,
      "functionZh": "给编程智能体使用的安全审计流程，涵盖代码侦察、覆盖检查、漏洞候选复核和结构化报告。",
      "reasonZh": "将发现与独立验证分开，并记录未证实的问题；适合想建立可追溯代码审计流程的团队。",
      "audience": "开发与安全"
    },
    {
      "name": "earthtojake/text-to-cad",
      "url": "https://github.com/earthtojake/text-to-cad",
      "stars": 19515,
      "weeklyGain": 2348,
      "functionZh": "为 AI 助手加入 CAD 建模能力，可在对话中生成、查看和继续修改三维模型，并提供浏览器模型查看器。",
      "reasonZh": "把文字需求连接到可查看的设计结果，适合快速制作零件原型或探索 AI 辅助建模。",
      "audience": "三维设计与制作"
    },
    {
      "name": "pingdotgg/t3code",
      "url": "https://github.com/pingdotgg/t3code",
      "stars": 27145,
      "weeklyGain": 2209,
      "functionZh": "集中控制本机的 Codex、Claude Code 等编程智能体，可用桌面、网页及手机端查看与接续任务。",
      "reasonZh": "有 Windows 安装方式与移动端入口，适合同时使用多个编程智能体、需要远程跟进任务的人。",
      "audience": "编程与效率"
    }
  ],
  "established": [
    {
      "name": "microsoft/PowerToys",
      "url": "https://github.com/microsoft/PowerToys",
      "stars": 139220,
      "weeklyGain": null,
      "functionZh": "微软的 Windows 实用工具合集，包含窗口分区、批量重命名、文字提取、颜色拾取和快捷启动等功能。",
      "reasonZh": "直接改善常见桌面操作，官方持续维护；Windows 用户可以先挑一两个工具试用。",
      "audience": "Windows 效率"
    },
    {
      "name": "obsproject/obs-studio",
      "url": "https://github.com/obsproject/obs-studio",
      "stars": 77383,
      "weeklyGain": null,
      "functionZh": "免费的屏幕录制与直播软件，可组合多个画面和音频来源，制作场景并进行实时切换。",
      "reasonZh": "录教程、演示软件或直播都用得上，生态成熟且跨平台。",
      "audience": "录屏与直播"
    },
    {
      "name": "jellyfin/jellyfin",
      "url": "https://github.com/jellyfin/jellyfin",
      "stars": 58021,
      "weeklyGain": null,
      "functionZh": "可自行部署的媒体服务器，用来整理、管理和在多种设备上播放个人电影、剧集与音乐库。",
      "reasonZh": "适合已有本地媒体收藏、想在家中设备间统一浏览播放的人。",
      "audience": "家庭媒体管理"
    }
  ]
},
{
  title: 'GitHub 使用',
  publishedAt: '2026-10-12 20:22 北京时间',
  publishedAtIso: '2026-10-12T12:22:00Z',
  growthWindow: '2026.10.06—2026.10.11',
  risingSource: 'https://github.com/OpenGithubs/github-weekly-rank',
  rising: [
    {
      name: 'tester-army/e2e',
      url: 'https://github.com/tester-army/e2e',
      stars: 9331,
      weeklyGain: 5695,
      functionZh: '用自然语言描述测试目标，让智能体操作网页或手机应用，再用断言检查结果；后续运行可回放已验证的操作。',
      reasonZh: '把难维护的端到端测试步骤和可验证的结果结合起来，适合需要频繁改版的产品团队。',
      audience: '开发与测试',
    },
    {
      name: 'DuarteSantos8/openGym',
      url: 'https://github.com/DuarteSantos8/openGym',
      stars: 10083,
      weeklyGain: 5050,
      functionZh: '可自行部署的训练与体重记录工具，支持制定计划、记录每组动作、查看肌群状态，并能导入常见健身应用的数据。',
      reasonZh: '功能完整，数据由自己掌控；已有演示站和安装说明，可以先体验再决定是否部署。',
      audience: '健身与自托管',
    },
    {
      name: 'anthropics/knowledge-work-plugins',
      url: 'https://github.com/anthropics/knowledge-work-plugins',
      stars: 29210,
      weeklyGain: 2680,
      functionZh: '面向销售、客服、产品、营销、财务等工作的 Claude 插件集合，内含对应的流程、工具连接和命令。',
      reasonZh: '能直接参考成熟的角色工作流设计，尤其适合寻找 AI 如何融入日常业务的人。',
      audience: '知识工作与 AI',
    },
    {
      name: 'TencentCloud/Octop',
      url: 'https://github.com/TencentCloud/Octop',
      stars: 8834,
      weeklyGain: 1940,
      functionZh: '可本地部署的多用户、多智能体助手，提供网页控制台，并连接飞书、钉钉、微信等聊天入口。',
      reasonZh: '把多人使用、智能体协作和常见中文通讯平台放在同一套开源方案中，值得关注其实际部署体验。',
      audience: '团队助手与自托管',
    },
  ] satisfies GithubPick[],
  established: [
    {
      name: 'yt-dlp/yt-dlp',
      url: 'https://github.com/yt-dlp/yt-dlp',
      stars: 197103,
      weeklyGain: null,
      functionZh: '支持众多网站的命令行音视频下载工具，可选择格式、字幕和元数据，并提供丰富的后处理选项。',
      reasonZh: '生态成熟且持续维护，是需要合法保存可下载音视频素材时很实用的基础工具。',
      audience: '音视频处理',
    },
    {
      name: 'immich-app/immich',
      url: 'https://github.com/immich-app/immich',
      stars: 116088,
      weeklyGain: null,
      functionZh: '自托管照片和视频管理平台，支持手机备份、相册分享、去重，以及按人物、地点和内容检索。',
      reasonZh: '适合希望把家庭影像留在自己服务器的人；功能覆盖了日常相册管理的关键场景。',
      audience: '照片备份与管理',
    },
    {
      name: 'localsend/localsend',
      url: 'https://github.com/localsend/localsend',
      stars: 94076,
      weeklyGain: null,
      functionZh: '让 Windows、macOS、Linux、Android 和 iOS 设备在同一局域网内互传文件与文字，无需登录或联网。',
      reasonZh: '安装后就能解决跨设备传文件的常见麻烦，使用门槛低，适合作为第一个试用项目。',
      audience: '跨设备文件传输',
    },
  ] satisfies GithubPick[],
},
];


