import { Translation } from './types';

export const zhTW: Translation = {
  nav: {
    home: '首頁',
    about: '關於',
    studio: '工作室',
    craft: '技藝',
    track: '履歷',
    roadmap: '時間軸',
    contact: '聯絡',
  },
  hero: {
    kicker: '陳格仁 — 多倫多 — {year}',
    chineseName: '陳格仁',
    titleLine1: 'GoBolt首席工程師。',
    titleLine2: '生產環境的 agentic AI，不做示範。',
    description:
      '{years} 年生產級系統經驗。如今在打造讓 agents 交付這些系統的平台。',
    seeWork: '查看作品',
    getInTouch: '聯絡我',
    stats: {
      yearsAtGoBolt: '年 @ GoBolt',
      nativeDev: 'AI原生開發',
    },
  },
  work: {
    kicker: '側面佐證',
    titleLine1: '持續交付，',
    titleLine2: '從頭到尾。',
    blurb:
      '獨立打造的 iOS 與 Web 應用，讓實戰肌肉持續上線。完整作品集都在工作室。',
    cta: 'www.bryanstudio.dev',
  },
  studio: {
    kicker: '幕後操盤手',
    pullQuote: '我先造出產品，再造出能造產品的工具。',
    bio: '常駐多倫多的全端工程師。主業：在GoBolt領導架構與前端系統。副業：Bryan Studio，一家獨立工作室，交付iOS和Web應用。我寫 TypeScript，用 AI agents 發布產品，比大多數人更在意那些「無聊」的部分：錯誤處理、可觀測性、清晰的 API。',
    facts: {
      basedLabel: '所在地',
      basedValue: '加拿大多倫多',
      dayJobLabel: '主業',
      dayJobValue: 'GoBolt首席軟體工程師 (2017—)',
      studioLabel: '工作室',
      studioValue: 'Bryan Studio — 獨立工作室',
      educationLabel: '學歷',
      educationValue: '多倫多大學電腦工程學士',
      offKeysLabel: '鍵盤外',
      offKeysValue: '貓咪、羽毛球、滑雪',
    },
  },
  craft: {
    kicker: '我如何工作',
    aiTitle: 'AI原生開發。',
    aiIntro:
      '日常主力是 T3 Code：Codex、Claude 與 Grok 並行，瀏覽器端的工作交給 Antigravity。從規格到上線，不是自動補全，是並肩作戰的隊友。底層的規則只有一條：改動先自證，再讓人相信。',
    ai: {
      t3Code: '一個工作台裡三路 agent 並行。規格 → 規劃 → 實作 → 上線。',
      antigravity: 'agent 優先的 IDE，負責瀏覽器與介面相關的工作：介面走查、截圖、現場迭代。',
      subagents: '並行專家分工；在 claude、gpt、grok 之間多模型路由。',
      agentTeams: '編排的pr-review團隊：主控 + 審查員 + 自動審批。',
      skills: '程式碼化的工作流 — linear → worktree → PR 一鍵完成。',
      mcp: 'linear、datadog、生產資料庫（唯讀）。',
      slashCommands: '領域特定指令：k8s、發布、問題分類。',
      anthropicSdk: '工具呼叫、提示快取、串流回應。',
    },
    categories: {
      frontend: '前端',
      backend: '後端 & 行動',
      infra: '工具 & 基礎建設',
    },
  },
  track: {
    kicker: '履歷回執',
  },
  roadmap: {
    kicker: '按日期排的里程碑',
    titleLine1: '已經交付，',
    titleLine2: '按順序。',
    intro: '履歷背後的發佈與上線，最新的排在最前。每一條日期都來自真實發生的工作。',
    readNote: '閱讀完整紀錄',
    items: [
      {
        date: '2026.12.11',
        title: '測試引擎升級為 agents 可直接呼叫的託管服務',
        detail:
          '測試引擎現在同時以託管 MCP 服務的形式執行：雲端測試會讀取自身失敗並自我修正，覆蓋地圖指明改動需要哪些測試，LLM 審批器按成文規則審查每個 PR，並在測試通過後放行合併。',
        href: '/writing/hosted-testing-service/',
      },
      {
        date: '2026.11.12',
        title: 'AI agents 錄製、剪輯並配音培訓影片',
        detail:
          'AI agents 把測試引擎裡的任意示範錄成影片，自動剪掉載入、等待與空白畫面，旁白跟著每一次點擊走，輸出帶字幕的培訓影片，營運團隊與產品經理不用現場示範就能學會新功能。',
        href: '/writing/demo-videos/',
      },
      {
        date: '2026.10.22',
        title: '為 AI agents 打造的端到端測試引擎',
        detail:
          '一條 CLI 在已完成資料初始化的本機環境啟動倉庫、商戶與手持端應用，由 agents 撰寫並執行測試，每次發佈都帶著不會破壞生產環境的證據。',
        href: '/writing/testing-engine/',
      },
      {
        date: '2026.09.30',
        title: '首個全自動 agentic 交付流程',
        detail: '產品經理把功能從需求一路推進到上線，中間的工程步驟由 agents 完成。',
        href: '/writing/agentic-delivery-flow/',
      },
      {
        date: '2026.09.30',
        title: 'MCP 伺服器擴展至商戶域',
        detail:
          '唯讀工具開放倉庫與商戶域的即時資料，OAuth 登入，按使用者範圍控管，支援在 Claude Desktop 與 Claude Code 中自助安裝。',
        href: '/writing/wms-mcp-server/',
      },
      {
        date: '2026.09.17',
        title: '首個倉庫 MCP 伺服器',
        detail: '第一批唯讀 MCP 工具，直接查詢倉庫即時資料，自助開放給工程團隊。',
        href: '/writing/wms-mcp-server/',
      },
    ],
    earlier: {
      label: "2026 之前",
      show: "展開更早的工作",
      hide: "收起更早的工作",
      items: [
        {
          period: "2021 - 2026",
          title: "每天在跑的倉庫平台",
          detail:
            "設計與維護 NestJS/PostgreSQL 後端及其上的 React 前端，支撐多個倉庫的日常營運。",
        },
        {
          period: "2021 - 2025",
          title: "撐得住失敗的後台任務",
          detail:
            "通用的 worker 模式，帶分散式鎖、重試與陳舊任務清理，讓長時間執行的任務可以排隊、恢復並被信任。",
        },
        {
          period: "2021 - 2025",
          title: "八個環境，一條流水線",
          detail:
            "用 Helm 與 ArgoCD 以程式碼管理 Kubernetes 部署，發佈是一次合併，不是一個下午。",
        },
        {
          period: "2018 - 2021",
          title: "掃描槍優先的前端",
          detail:
            "主導倉庫介面遷移到 TypeScript 與 hooks，為手持掃描槍與即時更新而設計。",
        },
        {
          period: "2018 - 2021",
          title: "配送路線規劃",
          detail:
            "基於 Google Maps API 建構車輛路線規劃，服務配送一側。",
        },
        {
          period: "2017 - 2018",
          title: "第一款行動應用與官網",
          detail:
            "交付公司第一個 React Native 應用，從零架起官網，並把 Stripe 支付接進前端。",
        },
      ],
    },
  },
  experience: {
    positions: {
      leadAiPlatform: {
        title: '首席 AI 平台工程師',
        responsibilities: [
          '打造測試與驗證平台：先用 Docker 在本機拉起整套服務，再演進為 agents 透過 MCP 呼叫的託管服務，失敗可自我修正，合併以證據為準',
          '推出首批面向即時營運資料的 MCP 伺服器：唯讀、OAuth 登入、按使用者範圍控管，Claude Desktop 與 Claude Code 可自助安裝',
          '讓 agentic AI 成為核心交付流程：用於 PR 審查與批准、文件與發佈的生產 agents，測試通過才放行合併',
          '推出公司首個 LLM 功能，並建立可重用的多供應商 LLM 整合層',
          '培訓工程團隊 AI 輔助開發：講解流程，並帶工程師上手各類 AI agents',
        ],
      },
      leadEngineer: {
        title: '首席軟體工程師',
        responsibilities: [
          '設計並維護 NestJS/PostgreSQL 後端（136+ 模組），支援 10 個倉庫的日常營運。',
          '主導 React 18 前端開發（130+ 路由）：掃描優先的倉庫操作介面，支援即時更新。',
          '以 GitOps（Helm、ArgoCD）管理 8 個環境的 Kubernetes 部署。',
        ],
      },
      leadFrontend: {
        title: '首席前端工程師',
        responsibilities: [
          '引入TypeScript、React Hooks、Styled-Components、React-Query、RecoilJS。',
          '使用Google Maps API建構綜合車輛路由系統。',
          '透過架構重構將前端樣板程式碼減少60%。',
        ],
      },
      fullStackLead: {
        title: '全端工程師 / 團隊負責人',
        responsibilities: [
          '設計並部署基於NestJS的倉庫庫存管理系統。',
          '整合AWS雲端基礎建設以支援可擴展性。',
          '領導跨職能團隊進行技術實作。',
        ],
      },
      frontendDev: {
        title: '前端開發工程師',
        responsibilities: [
          '引入Redux和SASS，改善狀態管理與樣式。',
          '開發公司首款React Native行動應用。',
          '從零開始建構主要業務網站。',
        ],
      },
      intern: {
        title: '前端開發實習生',
        responsibilities: [
          '現代化UI元件以提升使用者體驗。',
          '將Stripe支付處理整合到React前端。',
        ],
      },
    },
  },
  contact: {
    title: '聊聊吧。',
    description:
      '歡迎諮詢顧問、獨立開發合作以及有意思的問題。暫不考慮全職。',
    status: '目前狀態：接受顧問與獨立開發合作 · 不尋全職',
  },
  footer: {
    builtWith: '由 AI agents 建構',
    backToTop: '回到頂部',
  },
};
