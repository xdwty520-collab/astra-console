/* =========================================================
   Astra Console — GPT-6.3 Astra 资料与实验台  v1.1
   数据来源：OpenAI 官方发布页 / AWS Bedrock 模型卡 / 公开报道
   ========================================================= */
window.ASTRA_DATA = {
  version: "1.2.0",
  model: {
    name: "GPT-6.3 Astra",
    apiId: "gpt-6.3-astra",
    vendor: "OpenAI",
    release: "2026-12-11",
    tagline: "面向编码、视觉设计与专业工作的新一代旗舰模型",
    taglineEn: "A new flagship for coding, visual design, and professional work",
    contextWindow: 1050000,
    maxOutput: 130000,
    speedGain: 0.25,
    pricing: { input: 8.0, cachedInput: 0.4, output: 40.0, unit: "USD / 1M tokens" },
    availability: ["ChatGPT Plus", "Pro", "Business", "Edu", "Enterprise", "API (Responses / Agents)"],
    modalities: { input: ["文本", "图像", "音频", "视频", "语音"], output: ["文本", "图像", "语音", "视频"] },
    endpoints: ["Responses API", "Agents API", "Chat Completions", "Amazon Bedrock (Converse / Invoke)"],
    highlights: [
      { title: "原生音视频理解", titleEn: "Native audio & video", text: "可直接把声音当作 Token 处理，理解语气与背景声；视频帧联合编码，比逐帧处理更省 Token，还能自行决定对长视频中的关键几秒提高帧率重看。", textEn: "Processes sound as tokens to catch tone and ambient audio; jointly encodes video frames (fewer tokens than frame-by-frame) and can re-watch key seconds at a higher frame rate." },
      { title: "持续模式 Persistent Mode", titleEn: "Persistent mode", text: "Codex 与 Responses API 新增持续模式：可独立工作数小时、有时超过一天，不断审视假设并从每次尝试中改进。", textEn: "Now available in Codex and the Responses API: works independently for hours, sometimes over a day, revisiting assumptions and improving between attempts." },
      { title: "速度提升 25%", titleEn: "25% faster", text: "标准与快速模式的服务速度均提升 25%，是 OpenAI 迄今最快的前沿模型。", textEn: "Standard and fast modes are both 25% faster, making it OpenAI's fastest frontier model to date." },
      { title: "前端设计更强", titleEn: "Better front-end design", text: "855 条网站提示词盲测中，近五分之四的对比里评审者更喜欢 GPT-6.3 Astra 生成的网站（对比 GPT-6.2 Astra）。", textEn: "Across 855 website prompts, reviewers preferred sites built by GPT-6.3 Astra in nearly four out of five comparisons with GPT-6.2 Astra." },
      { title: "Token 效率", titleEn: "Token efficiency", text: "官方基准中多数任务取得最高分的同时，单任务成本显著低于同类前沿模型；Vals 代码迁移基准 89.6% 创纪录。", textEn: "Tops most official benchmarks while keeping per-task cost well below peers; set a 89.6% record on the Vals code-migration benchmark." },
      { title: "用量提升", titleEn: "3× usage limits", text: "ChatGPT Plus / Pro / Business 用户的 GPT-6.3 Astra 使用量提升至 GPT-6.2 Astra 的 3 倍。", textEn: "ChatGPT Plus / Pro / Business users get 3× the GPT-6.3 Astra usage of GPT-6.2 Astra." }
    ]
  },

  /* 官方基准：score 为得分（%），cost 为单任务成本（美元），null 表示官方未给出 */
  benchmarks: [
    { name: "Vals Index v2.3", category: "专业工作", categoryEn: "Professional work", scoreUnit: "%", results: {
      astra:    { score: 71.7, cost: 15.94 },
      opus55:   { score: 68.6, cost: 24.93 },
      fable52:  { score: 70.4, cost: 17.93 },
      gemini4:  { score: 69.8, cost: 7.36 }
    }},
    { name: "AA Intelligence Index v5.0.2", category: "通用能力", categoryEn: "General reasoning", scoreUnit: "", results: {
      astra:    { score: 64.0, cost: 6.13 },
      opus55:   { score: 59.1, cost: 10.04 },
      fable52:  { score: 64.8, cost: 26.54 },
      gemini4:  { score: 61.5, cost: 6.44 }
    }},
    { name: "Terminal-Bench 4.1", category: "智能体编程", categoryEn: "Agentic coding", scoreUnit: "%", results: {
      astra:    { score: 67.3, cost: 4.40 },
      opus55:   { score: 65.8, cost: 14.30 },
      fable52:  { score: 65.8, cost: 49.98 },
      gemini4:  { score: 61.2, cost: 5.82 }
    }},
    { name: "FrontierCode-AA 2.0", category: "智能体编程", categoryEn: "Agentic coding", scoreUnit: "%", results: {
      astra:    { score: 48.4, cost: 7.78 },
      opus55:   { score: 46.9, cost: 13.46 },
      fable52:  { score: 48.8, cost: 43.37 },
      gemini4:  { score: 44.4, cost: 8.65 }
    }},
    { name: "Vals Code Migration v1.1", category: "智能体编程", categoryEn: "Agentic coding", scoreUnit: "%", results: {
      astra:    { score: 89.6, cost: 46.77 },
      opus55:   { score: 80.5, cost: 72.30 },
      fable52:  { score: 85.8, cost: 68.68 },
      gemini4:  { score: 75.8, cost: 18.09 }
    }},
    { name: "Terminal-Bench-Science 0.1", category: "科学研究", categoryEn: "Science research", scoreUnit: "%", results: {
      astra:    { score: 78.9, cost: 10.28 },
      opus55:   { score: 63.3, cost: 23.21 },
      fable52:  { score: 74.6, cost: null },
      gemini4:  { score: 70.5, cost: null }
    }},
    { name: "Harvey Legal Agent-AA v1.1", category: "多步骤法律任务", categoryEn: "Legal (multi-step)", scoreUnit: "%", results: {
      astra:    { score: 17.5, cost: 13.22 },
      opus55:   { score: 4.2,  cost: 17.93 },
      fable52:  { score: 7.2,  cost: 39.84 },
      gemini4:  { score: 5.8,  cost: 7.57 }
    }},
    { name: "业务数据分析", category: "业务分析", categoryEn: "Business analysis", scoreUnit: "%", results: {
      astra:    { score: 51.0, cost: 13.83 },
      opus55:   { score: 38.9, cost: 15.74 },
      fable52:  { score: 43.5, cost: 42.31 },
      gemini4:  { score: 45.7, cost: 5.24 }
    }}
  ],

  models: [
    { key: "astra",   label: "GPT-6.3 Astra",    color: "#8b7bff", note: "OpenAI", noteEn: "OpenAI" },
    { key: "opus55",  label: "Claude Opus 5.5",  color: "#5fd8ff", note: "Anthropic", noteEn: "Anthropic" },
    { key: "fable52", label: "Claude Fable 5.2", color: "#ffd166", note: "Anthropic", noteEn: "Anthropic" },
    { key: "gemini4", label: "Gemini 4 Neon",    color: "#ff7ab6", note: "Google", noteEn: "Google" }
  ],
  categories: ["专业工作", "通用能力", "智能体编程", "科学研究", "多步骤法律任务", "业务分析"],

  recipes: [
    {
      id: "agent-coding", title: "智能体编程 / 终端任务", titleEn: "Agentic coding / terminal tasks", tag: "Terminal-Bench 风格", tagEn: "Terminal-Bench style",
      system: "你是一名严谨的软件工程智能体。先读代码、理解项目约定，再动手修改。每一步都说明意图；遇到测试失败自行排查，不要假设成功。",
      user: "仓库：<repo-path>\n任务：<描述要实现的功能或要修的 bug>\n约束：保持现有测试通过，不要改动公共 API。完成后运行测试并汇报 diff 摘要。"
    },
    {
      id: "video-analysis", title: "长视频分析（音视频理解）", titleEn: "Long video analysis", tag: "原生视频 / 音频", tagEn: "Native video / audio",
      system: "你擅长长视频分析。请同时关注画面动作、说话人语气和背景声音的对应关系；对关键片段可以要求提高帧率重看。",
      user: "视频：<url 或 上传文件>\n请输出：1) 时间线摘要（每 2 分钟一条）；2) 3 个关键转折点及依据；3) 画面与声音不一致的地方。"
    },
    {
      id: "frontend-design", title: "前端设计 / 网站生成", titleEn: "Front-end design / website generation", tag: "视觉设计", tagEn: "Visual design",
      system: "你是一名注重细节的前端设计师。输出可运行的单文件 HTML/CSS/JS，排版克制、有明确的视觉概念，避免模板化设计。",
      user: "做一个 <产品类型> 的落地页：<3 条核心卖点>。要求：响应式、无外部依赖、首屏 3 秒内可交互。"
    },
    {
      id: "data-analysis", title: "数据分析 / 金融建模", titleEn: "Data analysis / finance", tag: "专业工作", tagEn: "Professional work",
      system: "你是数据分析师。先确认数据口径与缺失值，再做分析；所有结论必须给出计算过程与不确定性。",
      user: "数据：<上传 csv 或说明数据位置>\n问题：<分析目标>\n输出：关键指标、异常点、结论与局限。"
    },
    {
      id: "persistent", title: "持续模式长任务", titleEn: "Persistent long-running task", tag: "Persistent Mode", tagEn: "Persistent Mode",
      system: "这是一个可能需要数小时的长期任务。请分阶段推进，每阶段结束记录假设与进度；如果被阻塞，明确说明需要什么输入。",
      user: "目标：<长期目标>\n完成标准：<可验证的验收条件>\n可以自行运行命令、查看日志、修正方案，直到达标或无法推进。"
    }
  ],

  migration: [
    { from: "gpt-6.2-astra", to: "gpt-6.3-astra", note: "模型 ID 更新；API 价格与 6.2 保持一致（输入 $8 / 缓存输入 $0.40 / 输出 $40 每百万 Token）", noteEn: "Model ID changes; API pricing stays the same as 6.2 ($8 input / $0.40 cached / $40 output per 1M tokens)." },
    { from: "纯文本请求", to: "音频 / 视频输入", note: "Responses API 与 Agents API 支持音频、视频输入；ChatGPT 与 Codex 已逐步开放", noteEn: "Responses API and Agents API accept audio and video; ChatGPT and Codex are rolling out access." },
    { from: "单次任务", to: "持续模式", note: "Codex 设置中开启 persistent mode；Responses API 可通过参数启用，支持数小时到一天以上的连续工作", noteEn: "Enable persistent mode in Codex; the Responses API can also enable it for hours-to-a-day sessions." },
    { from: "速度", to: "标准 / 快速模式 +25%", note: "无需改代码，服务端自动生效", noteEn: "No code change required; applies server-side." },
    { from: "用量", to: "3 倍额度", note: "Plus / Pro / Business 用户可用量提升至 6.2 的 3 倍", noteEn: "Plus / Pro / Business usage limits are 3× GPT-6.2 Astra." }
  ],

  sources: [
    { label: "OpenAI 官方：推出 GPT-6.3 Astra", url: "https://openai.com/zh-Hans-CN/index/introducing-gpt-6-3-astra/" },
    { label: "ChatGPT Learn：GPT-6.3 Astra", url: "https://learn.chatgpt.com/docs/whats-new/gpt-63-astra" },
    { label: "AWS Bedrock 模型卡：GPT-6.3 Astra", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-openai-gpt-6-3-astra.html" }
  ],

  mockReply: "收到。我会先拆解任务：读取项目结构 → 定位相关模块 → 制定最小改动方案 → 执行并运行测试。\n\n计划：\n1. 扫描 repo，确认技术栈与现有约定；\n2. 定位 <目标模块> 的入口与测试覆盖；\n3. 实施改动，保持公共 API 不变；\n4. 运行测试并汇总 diff 摘要与风险点。\n\n（这是本地模拟输出，未调用真实 API。）",
  mockReplyEn: "Got it. I'll break the task down: scan the repo → locate the relevant modules → plan the smallest viable change → implement and run tests.\n\nPlan:\n1. Scan the repo for stack and conventions.\n2. Locate the entry points and test coverage of <target module>.\n3. Implement changes while keeping the public API stable.\n4. Run tests and summarize the diff and risks.\n\n(This is a local mock response; no real API was called.)"
};
