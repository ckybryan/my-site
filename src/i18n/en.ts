import { Translation } from './types';

export const en: Translation = {
  nav: {
    home: 'Home',
    about: 'About',
    studio: 'Studio',
    craft: 'Craft',
    track: 'Track Record',
    roadmap: 'Roadmap',
    contact: 'Contact',
  },
  hero: {
    kicker: 'Bryan Chan — Toronto — {year}',
    titleLine1: 'Lead engineer at GoBolt.',
    titleLine2: 'Agentic AI in production, not demos.',
    description:
      '{years} years shipping production systems. Now building the platform that lets agents ship them.',
    seeWork: 'see the work',
    getInTouch: 'get in touch',
    stats: {
      yearsAtGoBolt: 'yrs @ GoBolt',
      nativeDev: 'native dev',
    },
  },
  work: {
    kicker: 'side proof',
    titleLine1: 'Still shipping,',
    titleLine2: 'end-to-end.',
    blurb:
      'Solo apps on iOS and web, built to keep the production muscle honest. Full catalog at the studio.',
    cta: 'www.bryanstudio.dev',
  },
  studio: {
    kicker: 'the operator',
    pullQuote:
      'I build the thing, then I build the thing that builds the thing.',
    bio: 'Toronto-based engineer working across the full stack. Day job: leading architecture and frontend systems at GoBolt. Side work: Bryan Studio, an indie shop shipping iOS and web apps. I write TypeScript, ship with coding agents, and care more about the boring parts than most: error handling, observability, clear APIs.',
    facts: {
      basedLabel: 'Based',
      basedValue: 'Toronto, Canada',
      dayJobLabel: 'Day job',
      dayJobValue: 'Lead SWE, GoBolt (2017—)',
      studioLabel: 'Studio',
      studioValue: 'Bryan Studio — indie',
      educationLabel: 'Education',
      educationValue: 'BASc Computer Eng, U of T',
      offKeysLabel: 'Off-keys',
      offKeysValue: 'Cats, badminton, snowboarding',
    },
  },
  craft: {
    kicker: 'how i work',
    aiTitle: 'AI-native development.',
    aiIntro:
      'T3 Code runs Codex, Claude and Grok side by side, with Antigravity for the browser-first work. From spec to ship. Not a typeahead; a teammate. The rule underneath it: a change proves itself before anyone has to trust it.',
    ai: {
      t3Code: 'one workspace, three agents. spec → plan → implement → ship.',
      antigravity:
        'agent-first IDE for the browser work: UI passes, screenshots, hands-on iteration.',
      subagents:
        'parallel specialists; multi-model routing across claude, gpt and grok.',
      agentTeams:
        'orchestrated pr-review team: lead + reviewer + auto-approver.',
      skills:
        'codified workflows — linear → worktree → PR in one command.',
      mcp: 'linear, datadog, production dbs (read-only).',
      slashCommands:
        'domain-specific commands for k8s, releases, triage.',
      anthropicSdk:
        'tool use, prompt caching, streaming responses.',
    },
    categories: {
      frontend: 'frontend',
      backend: 'backend & mobile',
      infra: 'tools & infra',
    },
  },
  track: {
    kicker: 'the receipt',
  },
  roadmap: {
    kicker: 'dated milestones',
    titleLine1: 'Shipped,',
    titleLine2: 'in order.',
    intro:
      'The releases behind the track record, newest first. Every date is a real one from the work itself.',
    readNote: 'Read the field note',
    items: [
      {
        date: '2026.12.11',
        title: 'Testing engine became a hosted service agents call',
        detail:
          'The testing engine now also runs as a hosted MCP service: cloud runs that read their own failures and self-correct, coverage maps that name the suites a change needs, and an LLM approver that grades each pull request against written rules and gates the merge on a passing run.',
        href: '/writing/hosted-testing-service/',
      },
      {
        date: '2026.11.12',
        title: 'AI agents film, cut and narrate training videos',
        detail:
          'AI agents shoot any demo in the testing engine, cut the loading, idle waits and dead footage, time the narration to every click and render a captioned training video, so operations teams and product managers learn a new feature without a live walkthrough.',
        href: '/writing/demo-videos/',
      },
      {
        date: '2026.10.22',
        title: 'End-to-end testing engine for AI agents',
        detail:
          'One CLI stands up the warehouse, merchant and handheld apps on seeded local data, AI agents write and run the suites, and every release carries evidence it will not break production.',
        href: '/writing/testing-engine/',
      },
      {
        date: '2026.09.30',
        title: 'First fully automated agentic delivery flow',
        detail:
          'A product manager takes a feature from request to shipped end to end, with the engineering steps in between automated.',
        href: '/writing/agentic-delivery-flow/',
      },
      {
        date: '2026.09.30',
        title: 'MCP server extended to the merchant domain',
        detail:
          'Read-only tools over live warehouse and merchant domain data, behind OAuth sign-in and per-user scoping, self-serve in Claude Desktop and Claude Code.',
        href: '/writing/wms-mcp-server/',
      },
      {
        date: '2026.09.17',
        title: 'First warehouse MCP server',
        detail:
          'The first read-only MCP tools over live warehouse data, shipped self-serve to the engineering team.',
        href: '/writing/wms-mcp-server/',
      },
    ],
    earlier: {
      label: "Before 2026",
      show: "Show earlier work",
      hide: "Hide earlier work",
      items: [
        {
          period: "2021 - 2026",
          title: "The warehouse platform that runs the day",
          detail:
            "Architected and maintained the NestJS/PostgreSQL backend and the React frontend over it, the system a network of warehouses runs on every day.",
        },
        {
          period: "2021 - 2025",
          title: "Background work that survives failure",
          detail:
            "A generic worker pattern with distributed locking, retries and stale-work cleanup, so long-running jobs could be queued, resumed and trusted.",
        },
        {
          period: "2021 - 2025",
          title: "Eight environments, one pipeline",
          detail:
            "Kubernetes deployments managed as code with Helm and ArgoCD, so a release is a merge rather than an afternoon.",
        },
        {
          period: "2018 - 2021",
          title: "A scanner-first frontend",
          detail:
            "Led the warehouse UI through TypeScript and hooks, built for handheld scanners and real-time updates on the floor.",
        },
        {
          period: "2018 - 2021",
          title: "Route planning for deliveries",
          detail:
            "Built vehicle routing on the Google Maps API for the delivery side of the operation.",
        },
        {
          period: "2017 - 2018",
          title: "The first mobile app and the public site",
          detail:
            "Shipped the first React Native app, built the company site from scratch, and put Stripe checkout in the customer frontend.",
        },
      ],
    },
  },
  experience: {
    positions: {
      leadAiPlatform: {
        title: 'Lead AI Platform Engineer',
        responsibilities: [
          'Built the testing and verification platform: a Docker engine that stood the whole stack up locally, then a hosted service agents call over MCP, where runs self-correct and a merge is gated on the evidence',
          'Released the first MCP servers over live operational data: read-only, OAuth sign-in, per-user scoping, self-serve setup for Claude Desktop and Claude Code',
          'Made agentic AI the core delivery workflow: production agents for PR review and approval, documentation and releases, with merges gated on a passing run',
          'Shipped the company\'s first LLM-powered feature, on a reusable multi-provider LLM integration layer',
          'Trained the engineering team on AI-assisted development: presented the workflow and onboarded engineers onto coding agents',
        ],
      },
      leadEngineer: {
        title: 'Lead Software Engineer',
        responsibilities: [
          'Architected a NestJS/PostgreSQL backend (136+ modules) powering daily operations across 10 warehouses.',
          'Led a React 18 frontend (130+ routes): scanner-first warehouse UI with real-time updates.',
          'Kubernetes deployments across 8 environments with GitOps (Helm, ArgoCD).',
        ],
      },
      leadFrontend: {
        title: 'Lead Frontend Developer',
        responsibilities: [
          'Introduced TypeScript, React Hooks, Styled-Components, React-Query, RecoilJS.',
          'Built a comprehensive vehicle routing system using Google Maps API.',
          'Reduced frontend boilerplate by 60% through architectural cleanup.',
        ],
      },
      fullStackLead: {
        title: 'Full Stack Engineer / Team Lead',
        responsibilities: [
          'Designed and deployed a NestJS-based warehouse inventory system.',
          'Integrated AWS cloud infrastructure for scalability.',
          'Led cross-functional team on technical implementation.',
        ],
      },
      frontendDev: {
        title: 'Frontend Developer',
        responsibilities: [
          'Introduced Redux and SASS for state management and styling.',
          'Built the company\'s first React Native mobile application.',
          'Developed the main business site from scratch.',
        ],
      },
      intern: {
        title: 'Frontend Developer Intern',
        responsibilities: [
          'Modernized UI components for better UX.',
          'Integrated Stripe payment processing with React frontend.',
        ],
      },
    },
  },
  contact: {
    title: "Let's talk.",
    description:
      'Open to advising, indie-dev contracts, and interesting problems. Not looking for full-time.',
    status:
      'Currently: open to advising & indie-dev contracts · not looking FT',
  },
  footer: {
    builtWith: 'built with coding agents',
    backToTop: 'back to top',
  },
};
