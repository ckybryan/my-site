export interface Translation {
  nav: {
    home: string;
    about: string;
    studio: string;
    craft: string;
    track: string;
    roadmap: string;
    contact: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    seeWork: string;
    getInTouch: string;
    stats: {
      yearsAtGoBolt: string;
      nativeDev: string;
    };
    chineseName?: string;
  };
  work: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    blurb: string;
    cta: string;
  };
  studio: {
    kicker: string;
    pullQuote: string;
    bio: string;
    facts: {
      basedLabel: string;
      basedValue: string;
      dayJobLabel: string;
      dayJobValue: string;
      studioLabel: string;
      studioValue: string;
      educationLabel: string;
      educationValue: string;
      offKeysLabel: string;
      offKeysValue: string;
    };
  };
  craft: {
    kicker: string;
    aiTitle: string;
    aiIntro: string;
    ai: {
      t3Code: string;
      antigravity: string;
      subagents: string;
      agentTeams: string;
      skills: string;
      mcp: string;
      slashCommands: string;
      anthropicSdk: string;
    };
    categories: {
      frontend: string;
      backend: string;
      infra: string;
    };
  };
  track: {
    kicker: string;
  };
  roadmap: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    intro: string;
    readNote: string;
    items: {
      date: string;
      title: string;
      detail: string;
      href?: string;
    }[];
    earlier: {
      label: string;
      show: string;
      hide: string;
      items: {
        period: string;
        title: string;
        detail: string;
      }[];
    };
  };
  experience: {
    positions: {
      leadAiPlatform: {
        title: string;
        responsibilities: string[];
      };
      leadEngineer: {
        title: string;
        responsibilities: string[];
      };
      leadFrontend: {
        title: string;
        responsibilities: string[];
      };
      fullStackLead: {
        title: string;
        responsibilities: string[];
      };
      frontendDev: {
        title: string;
        responsibilities: string[];
      };
      intern: {
        title: string;
        responsibilities: string[];
      };
    };
  };
  contact: {
    title: string;
    description: string;
    status: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
}
