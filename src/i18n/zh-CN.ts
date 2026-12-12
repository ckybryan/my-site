import { Translation } from './types';

export const zhCN: Translation = {
  nav: {
    home: '首页',
    about: '关于',
    studio: '工作室',
    craft: '技艺',
    track: '履历',
    roadmap: '时间线',
    contact: '联系',
  },
  hero: {
    kicker: '陈格仁 — 多伦多 — {year}',
    chineseName: '陈格仁',
    titleLine1: 'GoBolt首席工程师。',
    titleLine2: '生产环境的 agentic AI，不做演示。',
    description:
      '{years} 年生产级系统经验。如今在打造让 agents 交付这些系统的平台。',
    seeWork: '查看作品',
    getInTouch: '联系我',
    stats: {
      yearsAtGoBolt: '年 @ GoBolt',
      nativeDev: 'AI原生开发',
    },
  },
  work: {
    kicker: '侧面佐证',
    titleLine1: '持续交付，',
    titleLine2: '从头到尾。',
    blurb:
      '独立打造的 iOS 与 Web 应用，让实战肌肉持续在线。完整作品集都在工作室。',
    cta: 'www.bryanstudio.dev',
  },
  studio: {
    kicker: '幕后操盘手',
    pullQuote: '我先造出产品，再造出能造产品的工具。',
    bio: '常驻多伦多的全栈工程师。主业：在GoBolt领导架构与前端系统。副业：Bryan Studio，一家独立工作室，交付iOS和Web应用。我写 TypeScript，用 AI agents 发布产品，比大多数人更在意那些“无聊”的部分：错误处理、可观测性、清晰的 API。',
    facts: {
      basedLabel: '所在地',
      basedValue: '加拿大多伦多',
      dayJobLabel: '主业',
      dayJobValue: 'GoBolt首席软件工程师 (2017—)',
      studioLabel: '工作室',
      studioValue: 'Bryan Studio — 独立工作室',
      educationLabel: '学历',
      educationValue: '多伦多大学计算机工程学士',
      offKeysLabel: '键盘外',
      offKeysValue: '猫咪、羽毛球、滑雪',
    },
  },
  craft: {
    kicker: '我如何工作',
    aiTitle: 'AI原生开发。',
    aiIntro:
      '日常主力是 T3 Code：Codex、Claude 与 Grok 并行，浏览器端的工作交给 Antigravity。从规格到上线，不是自动补全，是并肩作战的队友。底层的规则只有一条：改动先自证，再让人相信。',
    ai: {
      t3Code: '一个工作台里三路 agent 并行。规格 → 规划 → 实现 → 上线。',
      antigravity: 'agent 优先的 IDE，负责浏览器与界面相关的工作：界面走查、截图、现场迭代。',
      subagents: '并行专家分工；在 claude、gpt、grok 之间多模型路由。',
      agentTeams: '编排的pr-review团队：主控 + 审查员 + 自动审批。',
      skills: '代码化的工作流 — linear → worktree → PR 一键完成。',
      mcp: 'linear、datadog、生产数据库（只读）。',
      slashCommands: '领域特定命令：k8s、发布、问题分类。',
      anthropicSdk: '工具调用、提示缓存、流式响应。',
    },
    categories: {
      frontend: '前端',
      backend: '后端 & 移动',
      infra: '工具 & 基础设施',
    },
  },
  track: {
    kicker: '履历回执',
  },
  roadmap: {
    kicker: '按日期排的里程碑',
    titleLine1: '已经交付，',
    titleLine2: '按顺序。',
    intro: '履历背后的发布与上线，最新的排在最前。每一条日期都来自真实发生的工作。',
    readNote: '阅读完整记录',
    items: [
      {
        date: '2026.12.11',
        title: '测试引擎升级为 agents 可直接调用的托管服务',
        detail:
          '测试引擎现在同时以托管 MCP 服务的形式运行：云端测试会读取自身失败并自我修正，覆盖地图指明改动需要哪些测试，LLM 审批器按成文规则审查每个 PR，并在测试通过后放行合并。',
        href: '/writing/hosted-testing-service/',
      },
      {
        date: '2026.11.12',
        title: 'AI agents 录制、剪辑并配音培训视频',
        detail:
          'AI agents 把测试引擎里的任意演示录成视频，自动剪掉加载、等待与空白画面，旁白跟着每一次点击走，输出带字幕的培训视频，运营团队与产品经理不用现场演示就能学会新功能。',
        href: '/writing/demo-videos/',
      },
      {
        date: '2026.10.22',
        title: '为 AI agents 打造的端到端测试引擎',
        detail:
          '一条 CLI 在已播种数据的本地环境启动仓库、商户与手持端应用，由 agents 编写并执行测试，每次发布都带着不会破坏生产环境的证据。',
        href: '/writing/testing-engine/',
      },
      {
        date: '2026.09.30',
        title: '首个全自动 agentic 交付流程',
        detail: '产品经理把功能从需求一路推进到上线，中间的工程步骤由 agents 完成。',
        href: '/writing/agentic-delivery-flow/',
      },
      {
        date: '2026.09.30',
        title: 'MCP 服务器扩展至商户域',
        detail:
          '只读工具开放仓库与商户域的实时数据，OAuth 登录，按用户范围管控，支持在 Claude Desktop 与 Claude Code 中自助安装。',
        href: '/writing/wms-mcp-server/',
      },
      {
        date: '2026.09.17',
        title: '首个仓库 MCP 服务器',
        detail: '第一批只读 MCP 工具，直接查询仓库实时数据，自助开放给工程团队。',
        href: '/writing/wms-mcp-server/',
      },
    ],
    earlier: {
      label: "2026 之前",
      show: "展开更早的工作",
      hide: "收起更早的工作",
      items: [
        {
          period: "2021 - 2026",
          title: "每天在跑的仓库平台",
          detail:
            "设计与维护 NestJS/PostgreSQL 后端及其上的 React 前端，支撑多个仓库的日常运营。",
        },
        {
          period: "2021 - 2025",
          title: "扛得住失败的后台任务",
          detail:
            "通用的 worker 模式，带分布式锁、重试与陈旧任务清理，让长时间运行的任务可以排队、恢复并被信任。",
        },
        {
          period: "2021 - 2025",
          title: "八个环境，一条流水线",
          detail:
            "用 Helm 与 ArgoCD 以代码管理 Kubernetes 部署，发布是一次合并，不是一个下午。",
        },
        {
          period: "2018 - 2021",
          title: "扫描枪优先的前端",
          detail:
            "主导仓库界面迁移到 TypeScript 与 hooks，为手持扫描枪与实时更新而设计。",
        },
        {
          period: "2018 - 2021",
          title: "配送路线规划",
          detail:
            "基于 Google Maps API 构建车辆路线规划，服务配送一侧。",
        },
        {
          period: "2017 - 2018",
          title: "第一款移动应用与官网",
          detail:
            "交付公司第一个 React Native 应用，从零搭起官网，并把 Stripe 支付接进前端。",
        },
      ],
    },
  },
  experience: {
    positions: {
      leadAiPlatform: {
        title: '首席 AI 平台工程师',
        responsibilities: [
          '打造测试与验证平台：先用 Docker 在本机拉起整套服务，再演进为 agents 通过 MCP 调用的托管服务，失败可自我修正，合并以证据为准',
          '推出首批面向实时运营数据的 MCP 服务器：只读、OAuth 登录、按用户范围管控，Claude Desktop 与 Claude Code 可自助安装',
          '让 agentic AI 成为核心交付流程：用于 PR 审查与批准、文档与发布的生产 agents，测试通过才放行合并',
          '推出公司首个 LLM 功能，并建立可重用的多供应商 LLM 集成层',
          '培训工程团队 AI 辅助开发：讲解流程，并带工程师上手各类 AI agents',
        ],
      },
      leadEngineer: {
        title: '首席软件工程师',
        responsibilities: [
          '设计并维护 NestJS/PostgreSQL 后端（136+ 模块），支撑 10 个仓库的日常运营。',
          '主导 React 18 前端开发（130+ 路由）：扫描优先的仓库操作界面，支持实时更新。',
          '以 GitOps（Helm、ArgoCD）管理 8 个环境的 Kubernetes 部署。',
        ],
      },
      leadFrontend: {
        title: '首席前端工程师',
        responsibilities: [
          '引入TypeScript、React Hooks、Styled-Components、React-Query、RecoilJS。',
          '使用Google Maps API构建综合车辆路由系统。',
          '通过架构重构将前端样板代码减少60%。',
        ],
      },
      fullStackLead: {
        title: '全栈工程师 / 团队负责人',
        responsibilities: [
          '设计并部署基于NestJS的仓库库存管理系统。',
          '集成AWS云基础设施以支持可扩展性。',
          '领导跨职能团队进行技术实施。',
        ],
      },
      frontendDev: {
        title: '前端开发工程师',
        responsibilities: [
          '引入Redux和SASS，改善状态管理与样式。',
          '开发公司首款React Native移动应用。',
          '从零开始构建主要业务网站。',
        ],
      },
      intern: {
        title: '前端开发实习生',
        responsibilities: [
          '现代化UI组件以提升用户体验。',
          '将Stripe支付处理集成到React前端。',
        ],
      },
    },
  },
  contact: {
    title: '聊聊吧。',
    description:
      '欢迎咨询顾问、独立开发合作以及有意思的问题。暂不考虑全职。',
    status: '当前状态：接受顾问与独立开发合作 · 不寻全职',
  },
  footer: {
    builtWith: '由 AI agents 构建',
    backToTop: '回到顶部',
  },
};
