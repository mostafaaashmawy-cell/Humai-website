export type Locale = 'ar' | 'en';

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteDictionary {
  locale: Locale;
  dir: 'rtl' | 'ltr';

  // Navigation
  nav: {
    links: NavLink[];
    ctaPrimary: string;
    ctaSecondary: string;
    switchLocale: string;
  };

  // Footer
  footer: {
    tagline: string;
    productTitle: string;
    solutionsTitle: string;
    resourcesTitle: string;
    companyTitle: string;
    legalTitle: string;
    contactTitle: string;
    copyright: string;
    statusText: string;
    links: {
      platform: string;
      aiAssistant: string;
      features: string;
      blueprints: string;
      pricing: string;
      solutions: string;
      security: string;
      resources: string;
      contact: string;
      privacy: string;
      terms: string;
    };
    contact: {
      email: string;
      whatsapp: string;
      location: string;
    };
  };

  // Shared
  shared: {
    badge: string;
    startTrial: string;
    bookDemo: string;
    learnMore: string;
    viewPlatform: string;
    viewAiAssistant: string;
    viewBlueprints: string;
    viewPricing: string;
    readMore: string;
    faqTitle: string;
    faqSubtitle: string;
    faqItems: { q: string; a: string }[];
    proofComingSoon: string;
    mentalModel: {
      step1: string;
      step2: string;
      step3: string;
      step4: string;
    };
  };

  // 1. Home Page
  home: {
    meta: { title: string; description: string };
    hero: {
      eyebrow: string;
      h1: string;
      subhead: string;
      ctaPrimary: string;
      ctaSecondary: string;
      trustBadges: string[];
    };
    valueStrip: string[];
    problem: {
      badge: string;
      title: string;
      subtitle: string;
      items: { title: string; description: string }[];
    };
    differentiator: {
      badge: string;
      title: string;
      subtitle: string;
      layers: {
        number: string;
        name: string;
        description: string;
        features: string[];
      }[];
    };
    aiTeaser: {
      badge: string;
      title: string;
      subtitle: string;
      highlight: string;
      scenarios: {
        title: string;
        userMessage: string;
        aiResponse: string;
        actionState?: string;
      }[];
      cta: string;
    };
    productOverview: {
      badge: string;
      title: string;
      subtitle: string;
      pillars: {
        id: string;
        title: string;
        description: string;
        capabilities: string[];
        linkText: string;
        href: string;
      }[];
    };
    productExperience: {
      badge: string;
      title: string;
      subtitle: string;
      screens: {
        name: string;
        subtitle: string;
        features: string[];
      }[];
    };
    blueprintsTeaser: {
      badge: string;
      title: string;
      subtitle: string;
      description: string;
      highlightList: string[];
      cta: string;
    };
    whoItsFor: {
      badge: string;
      title: string;
      subtitle: string;
      roles: {
        role: string;
        quote: string;
        description: string;
        benefit: string;
      }[];
    };
    beforeAfter: {
      badge: string;
      title: string;
      subtitle: string;
      before: {
        label: string;
        items: string[];
      };
      after: {
        label: string;
        items: string[];
      };
    };
    pricingPreview: {
      badge: string;
      title: string;
      subtitle: string;
      includedNote: string;
      annualSlogan: string;
      plans: {
        id: string;
        name: string;
        featured?: boolean;
        badge?: string;
        employees: string;
        annualPrice?: string;
        monthlyPrice?: string;
        periodLabel: string;
        priceLabel?: string;
        highlight: string;
      }[];
      note: string;
      cta: string;
    };
    securityTeaser: {
      badge: string;
      title: string;
      subtitle: string;
      points: { title: string; desc: string }[];
      cta: string;
    };
    finalCta: {
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
  };

  // 2. Platform Page
  platform: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
    };
    pillars: {
      id: string;
      title: string;
      tagline: string;
      whatIsIt: string;
      whyItMatters: string;
      businessBenefit: string;
      features: string[];
    }[];
    capabilities: {
      title: string;
      items: { title: string; description: string }[];
    };
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
  };

  // 3. AI Assistant Page
  aiAssistant: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      cta: string;
      clarification: string;
    };
    howItWorks: {
      badge: string;
      title: string;
      steps: { number: string; step: string; detail: string }[];
    };
    capabilities: {
      title: string;
      subtitle: string;
      categories: {
        name: string;
        icon: string;
        queries: string[];
        sampleDialog: { user: string; ai: string; confirmation?: string };
      }[];
    };
    security: {
      title: string;
      subtitle: string;
      items: { title: string; description: string }[];
    };
    scenarios: {
      title: string;
      items: { role: string; situation: string; command: string; result: string }[];
    };
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
  };

  // 4. Features Page
  features: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    categories: {
      id: string;
      name: string;
      description: string;
      items: { title: string; benefit: string; description: string }[];
    }[];
    cta: {
      title: string;
      button: string;
    };
  };

  // 5. Blueprints Page
  blueprints: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      notPdfsNotice: string;
    };
    items: {
      number: string;
      name: string;
      problem: string;
      whatYouLearn: string;
      operationalOutcome: string;
      category: string;
    }[];
    implementationSteps: {
      title: string;
      steps: { step: string; description: string }[];
    };
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
  };

  // 6. Solutions Page
  solutions: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    roles: {
      id: string;
      role: string;
      headline: string;
      subhead: string;
      challenges: string[];
      solutionWithHumai: string[];
      quote: string;
    }[];
    cta: {
      title: string;
      button: string;
    };
  };

  // 7. Pricing Page
  pricing: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    billingToggle: {
      monthlyLabel: string;
      annualLabel: string;
      annualSlogan: string;
      currency: string;
      perMonth: string;
      perYear: string;
    };
    included: {
      title: string;
      subtitle: string;
      items: string[];
      ratesNote: string;
    };
    plans: {
      id: string;
      name: string;
      featured?: boolean;
      badge?: string;
      employees: string;
      description: string;
      monthlyPrice?: string;
      annualPrice?: string;
      priceLabel?: string;
      cta: string;
      features: string[];
    }[];
    footnotes: {
      request: string;
      extraEmployee: string;
      extraPack: string;
      support: string;
      transparency: string;
      talkToSales: string;
    };
    faq: { q: string; a: string }[];
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
  };

  // 8. Security Page
  security: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      mantra: string;
    };
    pillars: {
      title: string;
      description: string;
      points: string[];
    }[];
    clarifications: {
      title: string;
      items: { claim: string; explanation: string }[];
    };
    cta: {
      title: string;
      button: string;
    };
  };

  // 9. Resources Page
  resources: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    categories: {
      name: string;
      items: { title: string; type: string; summary: string; tag: string }[];
    }[];
    cta: {
      title: string;
      button: string;
    };
  };

  // 10. Contact Page
  contact: {
    meta: { title: string; description: string };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
    };
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      employeesLabel: string;
      employeesPlaceholder: string;
      employeesOptions: string[];
      needsLabel: string;
      needsPlaceholder: string;
      submitButton: string;
      successTitle: string;
      successMessage: string;
    };
    directWhatsApp: {
      title: string;
      subtitle: string;
      buttonText: string;
      number: string;
      link: string;
    };
    whatHappensNext: {
      title: string;
      steps: string[];
    };
  };
}
