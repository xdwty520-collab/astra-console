# Astra Console

[![CI](https://github.com/xdwty520-collab/astra-console/actions/workflows/ci.yml/badge.svg)](https://github.com/xdwty520-collab/astra-console/actions/workflows/ci.yml)

> **GPT-6.3 Astra** 的开源资料站与提示词实验台：官方规格、基准对比、提示词工坊、迁移指南，全部可追溯来源。
> 纯前端、零依赖、静态数据，可离线运行，也可部署到 GitHub Pages。

![Astra Console 概览](assets/screenshot-overview.jpg)

## 为什么做这个

GPT-6.3 Astra 是 OpenAI 于 **2026-12-11** 发布的旗舰模型。官方信息分散在发布页、ChatGPT Learn、云厂商模型卡和媒体报道里，而大家最关心两点：

1. **它到底强在哪、贵在哪？** —— 基准分数必须和单任务成本放在一起看。
2. **提示词该怎么写？** —— 音视频输入、持续模式、智能体编程这些新能力需要新的提示词结构。

Astra Console 把这两件事放进一个可离线运行的静态站点里。

## 功能

| 模块 | 内容 |
|---|---|
| 📊 **概览** | 上下文窗口、最大输出、三档价格、速度提升、可用渠道、能力亮点 |
| 📈 **基准** | 8 项官方基准 × 4 个模型，每项同时展示**得分 + 单任务成本**；可按得分/成本排序、按类别筛选；含「Astra vs 最强竞品」条形图与「成本 × 得分」散点图 |
| 🧪 **实验台** | system/user 提示词编辑 → 实时估算 Token 与成本 → 导出 Responses API 的 JSON / Python / cURL；**本地模拟流式输出**；可展开「真实 API」用自带 Key 走兼容端点（浏览器直连受 CORS 限制，见说明） |
| 🌐 **中英切换** | 右上角按钮切换中文 / English；也支持链接参数 `?lang=en` 直接分享英文版 |
| 🧾 **配方** | 5 个可复用提示词模板：智能体编程、长视频分析、前端设计、数据分析、持续模式长任务 |
| 🔀 **迁移** | GPT-6.2 Astra → GPT-6.3 Astra 的变化与检查清单 |
| 🔗 **来源** | 每个数据点的出处链接与方法说明 |

![基准对比](assets/screenshot-bench.jpg)
![模型对比](assets/screenshot-compare.jpg)
![提示词实验台](assets/screenshot-lab.jpg)

## 快速开始

```bash
cd astra-console
python3 -m http.server 8080
# 打开 http://localhost:8080/
# 英文版：http://localhost:8080/?lang=en
```

> 也可以直接双击 `index.html`（本站不处理本地图片像素，file:// 下也可用）。
> 部署到 GitHub Pages 后访问 `https://<用户名>.github.io/astra-console/`。

## 核心数据（快照 2026-12-14）

| 规格 | 数值 |
|---|---|
| API 模型名 | `gpt-6.3-astra` |
| 上下文窗口 | **1,050,000 tokens** |
| 最大输出 | **130,000 tokens** |
| API 价格（每百万 Token）| 输入 **$8** · 缓存输入 **$0.40** · 输出 **$40** |
| 发布 | 2026-12-11（ChatGPT / Codex / API 逐步开放）|
| 关键能力 | 原生音视频理解、持续模式（数小时~一天以上）、速度 +25%、前端设计盲测约 4/5 更优 |

基准数据（得分 / 单任务成本，节选）：

| 基准 | GPT-6.3 Astra | Claude Opus 5.5 | Claude Fable 5.2 | Gemini 4 Neon |
|---|---|---|---|---|
| Terminal-Bench 4.1 | **67.3% / $4.40** | 65.8% / $14.30 | 65.8% / $49.98 | 61.2% / $5.82 |
| Vals Code Migration v1.1 | **89.6% / $46.77** | 80.5% / $72.30 | 85.8% / $68.68 | 75.8% / $18.09 |
| Harvey Legal Agent-AA v1.1 | **17.5% / $13.22** | 4.2% / $17.93 | 7.2% / $39.84 | 5.8% / $7.57 |

完整数据见 `assets/data.js`，来源为 [OpenAI 官方发布页](https://openai.com/zh-Hans-CN/index/introducing-gpt-6-3-astra/)、[ChatGPT Learn](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra) 与 [AWS Bedrock 模型卡](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-openai-gpt-6-3-astra.html)。

## 项目结构

```
astra-console/
├── index.html              # 单页应用骨架（6 个标签页）
├── assets/
│   ├── style.css           # 深空编辑风 UI
│   ├── app.js              # 路由 / i18n / 表格 / SVG 图表 / 实验台（零依赖）
│   ├── data.js             # 模型规格、基准、配方、迁移、来源（中英双语字段）
│   └── screenshot-*.jpg    # README 截图
├── LICENSE                 # MIT
└── README.md
```

## 实现说明

- **数据与视图分离**：所有事实性数据集中在 `assets/data.js`，改数据即可更新站点。
- **手写 SVG 图表**：两张图（对比条形图、成本-得分散点图）由 JS 生成，无图表库。
- **i18n**：界面文案走 `I18N` 字典，内容数据在中英文两种语言下取对应字段；提示词配方正文保留中文。
- **Token 估算**：CJK 字符 1 token/字、英文 1.3 token/词、符号 0.4 的近似规则，仅供成本感量。
- **模拟输出**：实验台默认流式输出为固定演示文本，**不会**发起网络请求。
- **Live API（实验）**：可填自备 Key 与兼容 endpoint 发起真实请求；Key 仅存于 sessionStorage。浏览器直连 `api.openai.com` 通常被 CORS 拦截，建议使用自己的代理/网关。
- **自检模式**：访问 `index.html?test=1`（可加 `&lang=en`）会把渲染与数据自检结果写入隐藏节点，便于自动化测试。

## 已知局限

- 数据为 2026-12-14 快照，官方可能调整价格或能力，请以官方为准。
- 基准对比表复刻自官方发布页的对比表；不同基准不可跨表直接比较。
- 持续模式在 API 中的具体参数名官方尚未在公开页给出，导出的代码中以注释提示，请以官方文档为准。
- 浏览器端的 Live API 受 CORS 限制，能否直连取决于你的 endpoint。

## License

[MIT](LICENSE) © 2026 xdwty520-collab

> 本站为非官方资料整理，与 OpenAI 无隶属关系。GPT、ChatGPT 等为 OpenAI 商标。

## v1.2 新增

| 功能 | 说明 |
|---|---|
| 🧬 **模型对比页** | 从基准数据聚合：胜场、平均得分、平均单任务成本，点击卡片可跳转筛选 |
| ⬇️ **CSV 导出** | 一键导出当前筛选/排序后的基准数据（benchmark, category, model, score, cost）|
| 🧮 **按月成本估算** | 实验台内置：调用次数 × 输入/输出 tokens → 每月美元成本（按 $8 / $40 每百万 Token）|
| 🔗 **可分享筛选状态** | 类别、排序写入 URL 参数，复制链接即可分享同一视图 |

## 访问统计

已启用 [GoatCounter](https://www.goatcounter.com/)（隐私友好、无 Cookie、免费）：

| 项目 | 值 |
|---|---|
| 统计后台 | https://xdwty520.goatcounter.com/（与 CCD LAB 共用）|
| 计数端点 | `https://xdwty520.goatcounter.com/count` |
| 区分方式 | 固定 path `/astra-console/`（用于区分本项目的流量）|
| 配置文件 | `assets/config.js`（已填好；清空字段即可停用）|

> 仅上报匿名访问路径，不采集个人数据、不使用 Cookie。

![访问统计徽章](https://hits.sh/github.com/xdwty520-collab/astra-console.svg)

