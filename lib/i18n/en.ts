import { SiteDictionary } from './types';

export const en: SiteDictionary = {
  locale: 'en',
  dir: 'ltr',

  // Navigation
  nav: {
    links: [
      { label: 'Home', href: '/en/' },
      { label: 'Platform', href: '/en/platform/' },
      { label: 'AI Assistant', href: '/en/ai-assistant/' },
      { label: 'Features', href: '/en/features/' },
      { label: 'Blueprints', href: '/en/blueprints/' },
      { label: 'Solutions', href: '/en/solutions/' },
      { label: 'Pricing', href: '/en/pricing/' },
      { label: 'Resources', href: '/en/resources/' },
    ],
    ctaPrimary: 'Get Started',
    ctaSecondary: 'Book a Demo',
    switchLocale: 'العربية',
  },

  // Footer
  footer: {
    tagline: 'The AI-powered HR & operations platform for modern businesses — featuring an executive WhatsApp assistant and downloadable PDF management Blueprints.',
    productTitle: 'Product & Platform',
    solutionsTitle: 'Solutions by Role',
    resourcesTitle: 'Resources & Guides',
    companyTitle: 'Company',
    legalTitle: 'Trust & Privacy',
    contactTitle: 'Direct Contact',
    copyright: '© 2026 HumAi. All rights reserved.',
    statusText: 'All systems & AI assistant operational',
    links: {
      platform: 'Core Platform',
      aiAssistant: 'AI Executive Assistant',
      features: 'Full Feature Library',
      blueprints: '10 Management Blueprints',
      pricing: 'Pricing & Plans',
      solutions: 'Role-Based Solutions',
      security: 'Data Governance & Security',
      resources: 'Operational Guides',
      contact: 'Book a Demo & Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    contact: {
      email: 'info@humai-hr.com',
      whatsapp: 'https://wa.me/201000000000',
      location: 'Cairo, Egypt',
    },
  },

  // Shared
  shared: {
    badge: 'HumAi Ecosystem',
    startTrial: 'Start Free Trial',
    bookDemo: 'Book a Live Demo',
    learnMore: 'Learn More',
    viewPlatform: 'Explore Platform',
    viewAiAssistant: 'Explore AI Assistant',
    viewBlueprints: 'Explore Blueprints',
    viewPricing: 'View Detailed Pricing',
    readMore: 'Read More',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Transparent, straightforward answers about the platform, AI assistant, and pricing.',
    faqItems: [
      {
        q: 'Is HumAi just another HR record-keeping tool?',
        a: 'No. Traditional HR software merely records data. HumAi combines four connected layers: a complete HR system + real-time operations engine + an executive AI assistant on WhatsApp that executes actions + practical downloadable PDF management Blueprints bundled with your plan (all 10 included in every plan).'
      },
      {
        q: 'How does the AI Assistant ensure financial and payroll accuracy?',
        a: 'Through strict Double Confirmation. The assistant never modifies payroll or executes financial actions without presenting an exact summary and receiving your explicit confirmation. Every action is permanently recorded in a tamper-proof audit log.'
      },
      {
        q: 'Do we need dedicated fingerprint hardware or on-premise servers?',
        a: 'None at all. HumAi is 100% cloud-native. Employees clock in from their smartphones within verified GPS geofenced perimeters for each branch, eliminating expensive hardware purchase and maintenance.'
      },
      {
        q: 'What happens if we reach the AI Assistant’s monthly request limit?',
        a: 'The assistant pauses new requests until the allowance resets at the start of the next month, or you can buy an add-on pack: 1,000 messages for 200 EGP. The rest of the system keeps working as usual.'
      },
      {
        q: 'How is company and employee data protected?',
        a: 'Every organization is architecturally isolated in a multi-tenant model. We enforce role-based access control (RBAC), end-to-end transport encryption, and strict manager phone authentication.'
      }
    ],
    proofComingSoon: 'Verified partner case studies and operational metrics coming soon.',
    mentalModel: {
      step1: 'Know what is happening',
      step2: 'Understand the data',
      step3: 'Decide with confidence',
      step4: 'Execute immediately',
    },
  },

  // 1. Home Page
  home: {
    meta: {
      title: 'HumAi | AI-Powered HR & Operations Platform with WhatsApp Assistant',
      description: 'Unify attendance, shifts, payroll, and field operations in one connected ecosystem. Powered by an executive WhatsApp AI assistant and downloadable PDF management Blueprints (all 10 included in every plan).',
    },
    hero: {
      eyebrow: 'The Next Generation of HR & Operations',
      h1: 'Stop running your business the old way.',
      subhead: 'HumAi unites HR, field operations, and an executive AI assistant in one connected platform — so you always know what is happening and act faster, straight from WhatsApp.',
      ctaPrimary: 'Start Your Experience',
      ctaSecondary: 'See How HumAi Works',
      trustBadges: [
        'Instant setup — zero hardware required',
        'Strict tenant data isolation & security',
        'Insurance and tax rates set by your company admin',
      ],
    },
    valueStrip: [
      'Core HR Platform',
      'GPS Geofenced Attendance',
      'Automated Payroll Engine',
      'Shift & Operations Governance',
      'WhatsApp AI Executive Assistant',
      'PDF Management Blueprints',
    ],
    problem: {
      badge: 'Operational Reality',
      title: 'Your problem isn’t HR. It’s how you manage it.',
      subtitle: 'Growing businesses waste hours juggling 5 to 8 disconnected tools that drain executive focus and hide operational friction.',
      items: [
        {
          title: 'Scattered Excel Spreadsheets',
          description: 'Separate files for each branch and month, error-prone manual formulas, and lost hours reconciling overtime and deductions.',
        },
        {
          title: 'Lost WhatsApp Messages',
          description: 'Leave requests, shift swaps, and deduction complaints disappear across chat threads, creating undocumented executive decisions.',
        },
        {
          title: 'Exhausting Manual Payroll',
          description: 'Tallying tardiness, cash advances, and penalties turns into an endless end-of-month fire drill without a clear audit trail.',
        },
        {
          title: 'Zero Real-Time Visibility',
          description: 'Management has no clue who showed up or who is late across branches without requesting manual reports that take days.',
        },
      ],
    },
    differentiator: {
      badge: 'The Core Difference',
      title: 'HumAi combines 4 operational layers into one ecosystem',
      subtitle: 'Traditional HR tools only store past data. HumAi adds an intelligent, real-time execution layer on top of daily operations.',
      layers: [
        {
          number: '01',
          name: 'Core HR Platform',
          description: 'Centralized digital employee profiles, document archiving, verified contracts, leave balances, and formal entitlements.',
          features: ['Complete employee record', 'Contract management', 'Live leave balances', 'Lightweight PWA portal'],
        },
        {
          number: '02',
          name: 'Field Operations Engine',
          description: 'Dynamic shift scheduling, branch-level GPS geofenced clock-in, and real-time live attendance monitoring.',
          features: ['GPS Geofencing', 'Live branch monitoring', 'Flexible shifts', 'Automated discipline triggers'],
        },
        {
          number: '03',
          name: 'AI Executive Assistant',
          description: 'A conversational executive interface on WhatsApp that understands natural business language and executes actions upon confirmation.',
          features: ['Natural language comprehension', 'Instant operational queries', 'Double confirmation', 'Audited payroll adjustments'],
        },
        {
          number: '04',
          name: 'PDF Management Blueprints',
          description: 'The Blueprints are practical, downloadable PDF management guides you apply in your company. They are not features inside the software. All plans include the full set of 10.',
          features: ['Delegation guide', 'Turnover reduction guide', 'Multi-branch governance', 'Practical policy templates'],
        },
      ],
    },
    aiTeaser: {
      badge: 'Executive Assistant on WhatsApp',
      title: 'Ask HumAi instead of opening the dashboard.',
      subtitle: 'Not a generic chatbot. A true executive assistant connected directly to your operational data, understanding your daily language, and acting upon your confirmation.',
      highlight: 'Ask → Understand → Confirm → Act',
      scenarios: [
        {
          title: 'Live Attendance Check',
          userMessage: 'Who was late today at the Tagamoa branch?',
          aiResponse: 'Tagamoa Branch: 3 employees arrived late (Ahmed Adel +22m, Sara Mahmoud +15m, Mostafa Hassan has not clocked in yet). The remaining 9 team members are on time.',
        },
        {
          title: 'Leave Balance Query',
          userMessage: 'How many casual leave days does Ahmed have left?',
          aiResponse: 'Ahmed Abdel Rahman has used 4 of his 6 annual casual leave days. Remaining: 2 casual days and 11 regular vacation days.',
        },
        {
          title: 'Secure Action with Double Confirmation',
          userMessage: 'Add a 500 EGP bonus for Mahmoud for hitting the weekly target.',
          aiResponse: '⚠️ Executive Confirmation Required:\nEmployee: Mahmoud Hassan\nItem: Special Target Bonus\nAmount: 500 EGP to be added to September payroll.\n\nDo you confirm this action?',
          actionState: 'Confirmed and recorded in the audit log successfully ✓',
        },
      ],
      cta: 'Explore the AI Executive Assistant',
    },
    productOverview: {
      badge: 'Platform Pillars',
      title: 'Comprehensive tools for the full employee lifecycle',
      subtitle: 'From the employee’s first day of onboarding to automated payroll runs that apply the insurance and tax rates your company configures, plus multi-branch shifts.',
      pillars: [
        {
          id: 'employee-exp',
          title: 'Employee Experience',
          description: 'A lightning-fast, lightweight web & mobile app (PWA). One-tap GPS clock-in, leave requests, cash advance tracking, and encrypted digital payslips.',
          capabilities: ['GPS Geofence check-in', 'Leave & advance requests', 'Encrypted payslips', 'Lightweight PWA portal'],
          linkText: 'Employee experience details',
          href: '/en/platform#employee-experience',
        },
        {
          id: 'people-org',
          title: 'People & Organization',
          description: 'Complete digital employee records, National ID and certificate archiving, contract renewal tracking, and granular role-based permissions.',
          capabilities: ['Unified 360° record', 'Contract renewal alerts', 'Cloud document vault', 'Granular role permissions'],
          linkText: 'People & organization details',
          href: '/en/platform#people-org',
        },
        {
          id: 'time-ops',
          title: 'Time & Operations',
          description: 'Real-time multi-branch visibility, rotating and flexible shifts, automated calculation of tardiness, early leaves, and approved overtime.',
          capabilities: ['Live branch dashboard', 'Flexible shift scheduling', 'Automated deduction rules', 'Overtime management'],
          linkText: 'Time & operations details',
          href: '/en/platform#time-operations',
        },
        {
          id: 'payroll-engine',
          title: 'Automated Payroll Engine',
          description: 'An automated engine pulling attendance hours, deductions, advances, and bonuses in seconds, then exporting a CSV payment file for bank transfer, InstaPay, or Vodafone Cash.',
          capabilities: ['Bulk monthly payroll', 'Company-set insurance & tax rates', 'Bank, InstaPay & Vodafone Cash CSV', 'Full financial audit trail'],
          linkText: 'Payroll engine details',
          href: '/en/platform#payroll',
        },
      ],
    },
    productExperience: {
      badge: 'Visual Interface',
      title: 'Designed for speed, clarity, and zero cognitive load',
      subtitle: 'No complex training manuals or multi-week onboardings. Intuitive and responsive on mobile and desktop alike.',
      screens: [
        {
          name: 'Geofenced Attendance Screen',
          subtitle: 'Validates that the employee is physically within the meter-accurate boundary before enabling check-in.',
          features: ['Real-time GPS validation', 'Anti-spoofing protection', '1-second check-in/out'],
        },
        {
          name: 'Live Multi-Branch Monitor',
          subtitle: 'A single unified dashboard displaying attendance rates, lateness, and shift shortages in real time.',
          features: ['Color-coded status indicators', 'Filter by branch & department', 'Instant supervisor alerts'],
        },
        {
          name: 'Automated Payroll Engine',
          subtitle: 'A complete breakdown of every entitlement, deduction, and advance with pre-approval audit controls.',
          features: ['Bank file generator', 'Automated advance deductions', 'Encrypted digital payslips'],
        },
        {
          name: 'WhatsApp Executive Assistant',
          subtitle: 'Direct operational management while on the go without opening your computer.',
          features: ['Natural language queries', 'Secure financial operations', 'Complete audit trail logging'],
        },
      ],
    },
    blueprintsTeaser: {
      badge: '10 Management Blueprints (PDF)',
      title: 'Software gives you tools. Blueprints give you the management playbook.',
      subtitle: 'Most software vendors leave you to invent your own operational rules. We provide downloadable PDF management guides tested in real SMEs.',
      description: 'The Blueprints are practical, downloadable PDF management guides you apply in your company. They are not features inside the software. All plans include the full set of 10.',
      highlightList: [
        'Effective Delegation & Follow-up Guide',
        'Key Talent Loyalty & Retention Guide',
        'Employee Turnover Reduction Guide',
        'Burnout Prevention & Shift Balance Guide',
        'Target & KPI Management Guide',
        'Multi-Branch Operational Scaling Guide',
      ],
      cta: 'Explore All Blueprints',
    },
    whoItsFor: {
      badge: 'Tailored by Role',
      title: 'Built for every leader seeking operational clarity',
      subtitle: 'Whether you are a business owner, HR director, or operations lead, HumAi delivers exact, actionable clarity.',
      roles: [
        {
          role: 'Business Owners & Executives',
          quote: '“Know everything that matters without waiting for end-of-month reports.”',
          description: 'Instant overview of payroll spend, attendance rates, and branch metrics straight from WhatsApp.',
          benefit: 'Reclaim executive focus and regain operational peace of mind.',
        },
        {
          role: 'HR Managers & Directors',
          quote: '“Cut repetitive administrative chores and focus on developing people.”',
          description: 'Automate payroll runs, leave balances, and document tracking while stopping repetitive employee inquiries.',
          benefit: 'Finish monthly payroll in minutes rather than days.',
        },
        {
          role: 'Operations & Branch Managers',
          quote: '“Know who is present, absent, and late across every branch in real time.”',
          description: 'Manage shifts, cover staffing shortages, and enforce GPS attendance without disputes.',
          benefit: 'Complete field discipline across all branches from day one.',
        },
        {
          role: 'Growing SMEs',
          quote: '“Scale your organization without multiplying operational overhead.”',
          description: 'A system that starts seamlessly with 10 employees and scales smoothly to 500+ with the same simplicity.',
          benefit: 'Organized administrative governance that builds stakeholder trust.',
        },
      ],
    },
    beforeAfter: {
      badge: 'The Contrast',
      title: 'The difference between fragmented chaos and HumAi',
      subtitle: 'A direct comparison showing how daily administrative friction turns into automated operational speed.',
      before: {
        label: 'Before HumAi (The Old Way)',
        items: [
          'Endless Excel spreadsheets with broken formulas and manual errors',
          'Fragmented WhatsApp threads and calls to track down absences',
          'Payroll reconciliation taking 3 to 5 days every month with repeated employee disputes',
          'Broken fingerprint machines and buddy-punching between coworkers',
          'Lost paper contracts and expired documents without management awareness',
        ],
      },
      after: {
        label: 'After HumAi (The Modern Way)',
        items: [
          'One unified cloud platform updated with live operational data in real time',
          'An executive WhatsApp AI assistant answering instantly and executing upon confirmation',
          'Monthly payroll for all employees in one go, with a CSV file for bank transfer, InstaPay, or Vodafone Cash',
          'GPS geofenced mobile attendance eliminating hardware costs and check-in fraud',
          'Encrypted digital document archiving with automated contract renewal alerts',
        ],
      },
    },
    pricingPreview: {
      badge: 'Straightforward pricing that scales with you',
      title: 'Clear plans. No surprises.',
      subtitle: 'Every plan includes the full system with all features. Plans differ only by employee count and monthly WhatsApp AI Assistant requests.',
      includedNote: 'All 10 PDF Blueprints are included in every plan. Extra employees and extra AI packs are optional add-ons.',
      annualSlogan: 'Pay for 10 months, get 12',
      plans: [
        {
          id: 'starter',
          name: 'Starter',
          employees: 'Up to 15 employees',
          annualPrice: '6,000',
          monthlyPrice: '600',
          periodLabel: 'EGP / month',
          highlight: '30 requests/mo + 10 Blueprints (PDF)',
        },
        {
          id: 'growth',
          name: 'Growth',
          featured: true,
          badge: 'Best for most companies',
          employees: 'Up to 50 employees',
          annualPrice: '12,000',
          monthlyPrice: '1,200',
          periodLabel: 'EGP / month',
          highlight: '100 req/mo + 10 Blueprints + Priority support',
        },
        {
          id: 'scale',
          name: 'Scale',
          employees: 'Up to 100 employees',
          annualPrice: '20,000',
          monthlyPrice: '2,000',
          periodLabel: 'EGP / month',
          highlight: '200 req/mo + 10 Blueprints + Priority support',
        },
        {
          id: 'business',
          name: 'Business',
          employees: '100+ employees',
          periodLabel: 'Tailored to your company',
          priceLabel: 'Contact us',
          highlight: '200+ req/mo + 10 Blueprints + Priority support',
        },
      ],
      note: 'Each extra employee above the plan limit: 50 EGP per month, or 500 EGP per year (billed as 10 months).',
      cta: 'View Detailed Pricing & Plans',
    },
    securityTeaser: {
      badge: 'Security & Governance',
      title: 'Powerful AI. But strictly accountable.',
      subtitle: 'HumAi’s AI assistant is an audited execution tool controlled by your permissions. It never acts autonomously.',
      points: [
        {
          title: 'Strict Role-Based Permissions',
          desc: 'The assistant only interacts with verified manager phone numbers and rejects unauthorized inquiries.',
        },
        {
          title: 'Complete Tenant Isolation',
          desc: 'Your company data is isolated within an encrypted multi-tenant architecture.',
        },
        {
          title: 'Double Confirmation for Financial Operations',
          desc: 'Any bonus, deduction, or payroll change requires explicit confirmation and is logged permanently.',
        },
        {
          title: 'Zero Hallucination Numbers',
          desc: 'The assistant never guesses numbers; it queries your exact database records deterministically.',
        },
      ],
      cta: 'Review Our Security Architecture',
    },
    finalCta: {
      title: 'Ready to bring your company into the AI era?',
      subtitle: 'Start with an enterprise-grade HR & operations platform and experience how an executive assistant saves hours of daily follow-up.',
      ctaPrimary: 'Start Your Free Trial',
      ctaSecondary: 'Book a Guided Demo',
    },
  },

  // 2. Platform Page
  platform: {
    meta: {
      title: 'Platform Architecture | HumAi — Modern HR & Operations',
      description: 'Explore HumAi’s complete platform: Employee Experience, People & Organization, Time & Operations, and the Automated Payroll Engine.',
    },
    hero: {
      badge: 'Core Platform',
      title: 'One platform connecting people, operations, and executive decisions',
      subtitle: 'Engineered as the operational backbone for ambitious SMEs: combining administrative accuracy with real-time field speed.',
      ctaPrimary: 'Get Started Free',
      ctaSecondary: 'Book a Guided Demo',
    },
    pillars: [
      {
        id: 'employee-experience',
        title: 'Employee Experience',
        tagline: 'A fast, lightweight employee app protecting rights and eliminating repetitive questions',
        whatIsIt: 'An intuitive web and mobile app (PWA) requiring zero heavy app store downloads.',
        whyItMatters: 'When employees check leave balances, clock in with verified dignity, and access digital payslips, trust rises and HR inquiries plummet.',
        businessBenefit: 'Reduces repetitive employee inquiries by over 70%.',
        features: [
          'GPS Geofenced mobile clock-in/out, with one check-in per day or multiple check-ins',
          'Multi-day leave that excludes weekly days off and public holidays',
          'Cash advance requests and installment tracking',
          'Digital payslips with employee receipt confirmation',
          'Self-service personal info & document uploads',
        ],
      },
      {
        id: 'people-organization',
        title: 'People & Organization',
        tagline: 'Unified digital profiles and strict organizational governance',
        whatIsIt: 'A centralized cloud repository housing every employee’s file, contract, official documents, and career history.',
        whyItMatters: 'Losing employee paperwork or missing contract renewal deadlines triggers serious legal liability and fines.',
        businessBenefit: 'Complete legal readiness for government and audit inspections.',
        features: [
          '360° unified digital employee profiles',
          'Encrypted document vault for National IDs & certificates',
          'In-app alerts 30 and 14 days before contract, probation, national ID, residency, and passport expiry',
          'Flexible organizational chart & job family hierarchies',
          'Granular permissions by department and branch',
        ],
      },
      {
        id: 'time-operations',
        title: 'Time & Operations',
        tagline: 'Real-time shift governance, branch visibility, and field discipline',
        whatIsIt: 'A robust operations engine for multi-branch shift scheduling and meter-accurate GPS geofencing.',
        whyItMatters: 'Businesses with retail, food & beverage, or multiple branches suffer from surprise staffing shortages and check-in fraud.',
        businessBenefit: 'Eliminates buddy-punching and guarantees shift readiness.',
        features: [
          'Meter-accurate GPS perimeter for every branch',
          'Weekly shift roster, manager-approved shift swaps, and a company-set night-shift allowance',
          'Live dashboard showing present, absent, and late staff — managers see only their direct team',
          'Automated calculation of tardiness and approved overtime',
          'Off-site task logging with supervisor approval',
        ],
      },
      {
        id: 'payroll-engine',
        title: 'Automated Payroll Engine',
        tagline: 'Generate complete monthly payroll in seconds using the rates your company configures',
        whatIsIt: 'An automated financial engine pulling attendance, penalties, advances, and bonuses into final payslips, using the insurance and tax rates set by your company admin.',
        whyItMatters: 'Manual payroll consumes days of executive time and causes friction with staff.',
        businessBenefit: 'Completes monthly payroll in minutes with 100% calculation accuracy.',
        features: [
          'Run monthly payroll for all employees in one go',
          'Applies the social insurance and tax rates set by your company admin',
          'Export a CSV payment file for bank transfer, InstaPay, or Vodafone Cash',
          'Digital payslips with employee receipt confirmation after payment',
          'Complete audit trail recording every deduction rationale',
        ],
      },
    ],
    capabilities: {
      title: 'Engineered for operational scalability',
      items: [
        {
          title: 'Multi-Branch Management',
          description: 'Control all branches from one central dashboard while tailoring shift hours to local needs.',
        },
        {
          title: 'Target & KPI Management',
          description: 'Set monthly and quarterly team targets and KPIs, and follow progress from the same platform.',
        },
        {
          title: 'Digital Contracts & Policies',
          description: 'Legally vetted employment contract templates and internal workplace rulebooks.',
        },
        {
          title: 'Comprehensive Audit Trail',
          description: 'Track who edited what, when, and why across all financial and administrative records.',
        },
      ],
    },
    cta: {
      title: 'Ready to bring order to your company’s operations?',
      subtitle: 'Join ambitious businesses scaling smoothly with HumAi.',
      button: 'Start Free Trial Today',
    },
  },

  // 3. AI Assistant Page
  aiAssistant: {
    meta: {
      title: 'AI Executive Assistant | HumAi — WhatsApp Operational Intelligence',
      description: 'An executive assistant connected to your operations. Ask questions, analyze attendance, and execute actions on WhatsApp with double confirmation.',
    },
    hero: {
      badge: 'AI Executive Assistant',
      title: 'The AI assistant that understands your business on WhatsApp',
      subtitle: 'Not a generic surface-level chatbot. An executive assistant connected to your live database, understanding natural business language, and giving you operational control while on the move.',
      cta: 'Try the Assistant Now',
      clarification: 'The assistant functions as an audited execution layer over HumAi and never modifies financial records without your explicit double confirmation.',
    },
    howItWorks: {
      badge: 'The 5-Step Loop',
      title: 'How your messages turn into verified operational actions',
      steps: [
        {
          number: '01',
          step: 'Ask',
          detail: 'Send a voice note or text on WhatsApp just as you would message your operations chief.',
        },
        {
          number: '02',
          step: 'Understand',
          detail: 'Our AI model identifies your intent, context, and operational entities with zero ambiguity.',
        },
        {
          number: '03',
          step: 'Analyze',
          detail: 'The assistant queries your exact live database deterministically with zero numerical hallucination.',
        },
        {
          number: '04',
          step: 'Confirm',
          detail: 'For administrative or financial actions (bonuses, deductions, leaves), it displays a structured confirmation dialog.',
        },
        {
          number: '05',
          step: 'Act',
          detail: 'Upon your explicit approval, the change updates payroll immediately and records into the audit log.',
        },
      ],
    },
    capabilities: {
      title: 'What can your executive assistant do?',
      subtitle: 'Practical operational superpowers that eliminate the need to open laptops while on the road.',
      categories: [
        {
          name: 'Attendance & Branch Operations',
          icon: 'Clock',
          queries: [
            'Who clocked in late today at the Maadi branch?',
            'What is the sales team attendance rate this week?',
            'Did the site engineer check in on time?',
          ],
          sampleDialog: {
            user: 'Who is absent today at headquarters?',
            ai: 'At Headquarters: 2 employees are absent (Karim Mahmoud - approved casual leave, and Dalia Samir - unrecorded absence). The remaining 18 team members are present.',
          },
        },
        {
          name: 'Leaves, Balances & Entitlements',
          icon: 'Calendar',
          queries: [
            'How many vacation days does Nourhan have left?',
            'Who in finance requested time off next week?',
            'Does Hossam’s balance permit a 3-day leave?',
          ],
          sampleDialog: {
            user: 'Nourhan requested 2 days off. Does her balance allow it?',
            ai: 'Yes, Nourhan Ali has 14 regular vacation days remaining. Her last leave was 45 days ago. Would you like to approve this request?',
          },
        },
        {
          name: 'Financial Actions & Payroll Adjustments',
          icon: 'DollarSign',
          queries: [
            'Add 1,000 EGP bonus for Ibrahim for closing the deal.',
            'Deduct 2 days from Tarek for unexcused absence.',
            'Log a 2,000 EGP advance for Mohamed on this month’s salary.',
          ],
          sampleDialog: {
            user: 'Add a 1,000 EGP bonus for Ibrahim for achieving the target.',
            ai: '⚠️ Executive Confirmation Required:\nEmployee: Ibrahim Saeed (Sales)\nItem: Target Achievement Bonus\nAmount: 1,000 EGP to be added to September payroll.\n\nDo you confirm this addition?',
            confirmation: 'Confirmed and recorded in the audit log successfully ✓',
          },
        },
        {
          name: 'Executive & Summary Reports',
          icon: 'TrendingUp',
          queries: [
            'What is our total payroll cost this month vs last month?',
            'How much in total salary advances has been paid out so far?',
            'What is the average tardiness in operations this month?',
          ],
          sampleDialog: {
            user: 'What is the total cash advance volume this month?',
            ai: 'Total approved salary advances for September stand at 18,500 EGP across 7 employees, representing 4.2% of projected net payroll.',
          },
        },
      ],
    },
    security: {
      title: 'Strict governance: nothing happens without your explicit consent',
      subtitle: 'Built on corporate security standards to protect your financials and operational records.',
      items: [
        {
          title: 'Strict Phone Authentication',
          description: 'The assistant only interacts with verified manager numbers configured in your dashboard and ignores unknown senders.',
        },
        {
          title: 'Full Multi-Tenant Data Isolation',
          description: 'Your organization’s records are isolated and never cross paths with any other account.',
        },
        {
          title: 'Double Confirmation for Financials',
          description: 'No bonus, penalty, or advance is ever executed without an explicit confirmation prompt and your consent.',
        },
        {
          title: 'Permanent Audit Trail',
          description: 'Every interaction and command executed through the assistant is permanently logged for accounting reviews.',
        },
      ],
    },
    scenarios: {
      title: 'Real-world situations in a leader’s day',
      items: [
        {
          role: 'Founder Traveling Between Meetings',
          situation: 'You need to know if all branch locations opened on time without calling branch supervisors one by one.',
          command: '“Which branches had late check-ins today?”',
          result: 'A 4-second executive summary detailing branch status and present headcounts.',
        },
        {
          role: 'Field Operations Director',
          situation: 'A team member is assigned an off-site installation and you need to log attendance without laptop access.',
          command: '“Log an external assignment for Mahmoud from 9 AM to 2 PM.”',
          result: 'The assistant validates supervisor rights and logs the task upon confirmation.',
        },
        {
          role: 'HR Lead in an Executive Review',
          situation: 'The CFO asks for the exact total of bonuses approved this month before closing the budget.',
          command: '“What is the total bonus sum logged for September so far?”',
          result: 'Exact, audited numbers broken down by department within seconds.',
        },
      ],
    },
    cta: {
      title: 'Ready to try an executive assistant on WhatsApp for your team?',
      subtitle: "An executive assistant on WhatsApp that understands natural Egyptian Arabic, within your plan's monthly request allowance.",
      button: 'Get Started with HumAi',
    },
  },

  // 4. Features Page
  features: {
    meta: {
      title: 'Full Feature Library | HumAi — Everything Your Business Needs',
      description: 'A comprehensive catalog of HumAi capabilities: from GPS geofenced attendance to automated payroll, contracts, and AI execution.',
    },
    hero: {
      badge: 'Feature Catalog',
      title: 'Every capability you need to build a disciplined, scalable company',
      subtitle: 'Every plan includes the full system with all of these features. Plans differ only by employee count and monthly WhatsApp AI Assistant requests.',
    },
    categories: [
      {
        id: 'attendance',
        name: 'Attendance & Discipline',
        description: 'Accurate time tracking without legacy hardware or paper rosters.',
        items: [
          {
            title: 'GPS Geofencing',
            benefit: 'Guarantees clock-ins only happen on physical premises.',
            description: 'Define meter-accurate perimeters for each branch. Employees can only record check-in within that designated zone.',
          },
          {
            title: 'One Check-In or Multiple Check-Ins',
            benefit: 'Match attendance to how your company actually works.',
            description: 'Choose one check-in per day, or allow multiple check-ins, from your company settings.',
          },
          {
            title: 'Weekly Shift Roster & Swaps',
            benefit: 'Keep retail, restaurant, and night teams covered.',
            description: 'Build a weekly shift roster, let employees request shift swaps with manager approval, and set a night-shift allowance that your company defines.',
          },
          {
            title: 'Live Operational Monitoring',
            benefit: 'Instant awareness of who is in and who is late.',
            description: 'A live dashboard showing attendance and lateness. Managers follow only their direct team, while the company admin sees the whole company.',
          },
          {
            title: 'Automated Overtime & Lateness',
            benefit: 'Enforces fair rules without manual calculations.',
            description: 'Calculates grace periods, early departures, and approved overtime based on predefined shift parameters.',
          },
        ],
      },
      {
        id: 'payroll',
        name: 'Automated Payroll & Benefits',
        description: 'End-to-end payroll runs that apply the insurance, tax, and allowance rates your company configures.',
        items: [
          {
            title: 'Bulk Monthly Payroll',
            benefit: 'Close monthly payroll in minutes instead of days.',
            description: 'Run payroll for all employees in one go. The system pulls attendance, absences, salary advances, bonuses, and penalties into audited salary sheets.',
          },
          {
            title: 'Company-Configured Insurance & Tax Rates',
            benefit: 'Your admin sets the rates; payroll applies them.',
            description: 'Your company admin sets the social insurance and tax rates for your company, and the system applies those rates when calculating payroll.',
          },
          {
            title: 'Bank, InstaPay & Vodafone Cash CSV',
            benefit: 'Disburse salaries quickly and securely.',
            description: 'Export a CSV payment file for bank transfer, InstaPay, or Vodafone Cash, with support for Arabic names.',
          },
          {
            title: 'Digital Payslips & Receipt Confirmation',
            benefit: 'Clear pay details, plus proof the employee received salary.',
            description: 'Digital payslips show gross pay, deductions, and net salary. After payment, the employee confirms receipt and the confirmation is recorded.',
          },
          {
            title: 'Salary Advances',
            benefit: 'Track advances without a side spreadsheet.',
            description: 'Employees can request salary advances, managers review them, and approved amounts are deducted through payroll.',
          },
        ],
      },
      {
        id: 'leaves',
        name: 'Leave & Time-Off Governance',
        description: 'Transparent workflows for vacation balances and formal permissions.',
        items: [
          {
            title: 'Multi-Day Leave & Company Balances',
            benefit: 'Leave days match your real working calendar.',
            description: 'Multi-day leave requests exclude weekly days off and public holidays. Your company sets annual, casual, and sick leave balances, and overlapping or over-balance requests are blocked.',
          },
          {
            title: 'Multi-Level Approval Workflows',
            benefit: 'Orderly chain of command with zero paper.',
            description: 'Routes leave requests to direct supervisors and HR leads with full approval/rejection audit logging.',
          },
          {
            title: 'Shared Department Leave Calendar',
            benefit: 'Prevents team scheduling conflicts.',
            description: 'Visual calendar showing planned vacations across departments to preserve operational continuity.',
          },
        ],
      },
      {
        id: 'targets',
        name: 'Targets & KPIs',
        description: 'Set clear goals for people and teams, then follow progress in one place.',
        items: [
          {
            title: 'Targets and KPIs',
            benefit: 'Everyone knows what success looks like this month.',
            description: 'Set targets and KPIs for employees and teams, and review progress alongside attendance, payroll, and operations.',
          },
        ],
      },
      {
        id: 'documents',
        name: 'Contracts & Digital Vault',
        description: 'Secure cloud archiving and in-app expiry reminders for key employee dates and documents.',
        items: [
          {
            title: 'Cloud Document Vault',
            benefit: 'Locate any employee document in seconds.',
            description: 'Encrypted storage for National IDs, academic certificates, criminal records, and military status sheets.',
          },
          {
            title: 'Contract & Document Expiry Alerts',
            benefit: 'See upcoming expiries before they become a surprise.',
            description: 'In-app notifications for the company admin and the direct manager 30 and 14 days before contracts, probation, national IDs, residency, and passports expire.',
          },
          {
            title: 'Vetted Contract Templates',
            benefit: 'Ready agreements tailored for Egyptian businesses.',
            description: 'Standardized templates for fixed-term, remote, and contractor agreements aligned with common workplace practice.',
          },
        ],
      },
      {
        id: 'setup',
        name: 'Setup & Manager Access',
        description: 'Get a new company running quickly, with manager access limited to the right people.',
        items: [
          {
            title: 'Guided Setup Checklist',
            benefit: 'New companies know exactly what to do first.',
            description: 'A guided setup checklist walks a new company through the first configuration steps after signup.',
          },
          {
            title: 'Managers See Their Direct Team',
            benefit: 'Each manager stays focused on their own people.',
            description: 'Manager access is limited to their direct team. Company admins keep visibility across the whole company.',
          },
        ],
      },
      {
        id: 'ai-features',
        name: 'AI Executive Assistant',
        description: 'Conversational operations on WhatsApp acting on your explicit confirmation.',
        items: [
          {
            title: 'Natural Business Dialect',
            benefit: 'Zero learning curve for busy executives.',
            description: 'Communicate naturally on WhatsApp just as you would message your office manager.',
          },
          {
            title: 'Double Confirmation Safeguards',
            benefit: 'Complete financial safety and peace of mind.',
            description: 'The assistant prompts for explicit confirmation before executing any bonus, deduction, or salary adjustment.',
          },
          {
            title: 'Instant Multi-Branch Inquiries',
            benefit: 'Operational awareness while traveling.',
            description: 'Ask about attendance, tardiness, and advance volumes on WhatsApp without opening your computer.',
          },
        ],
      },
    ],
    cta: {
      title: 'Want to experience these capabilities in your business?',
      button: 'Start Free Trial Today',
    },
  },

  // 5. Blueprints Page
  blueprints: {
    meta: {
      title: '10 Management Blueprints (PDF Guides) | HumAi',
      description: 'The Blueprints are practical, downloadable PDF management guides you apply in your company. They are not features inside the software. All plans include the full set of 10.',
    },
    hero: {
      badge: 'Practical PDF Management Guides',
      title: '10 PDF Blueprints to build a strong, scalable management foundation',
      subtitle: 'Software gives you the tools. Our Blueprints give you the downloadable management playbooks to apply with your team.',
      notPdfsNotice: 'The 10 Blueprints are practical PDF management guides — rules, steps, and metrics you download and apply in your company. They are not modules that auto-configure inside the software. All plans include the full set of 10.',
    },
    items: [
      {
        number: '01',
        name: 'Effective Delegation & Follow-up Guide',
        category: 'Leadership & Control',
        problem: 'The business owner is buried in trivial daily firefighting and cannot focus on strategic growth due to fear of employee oversights.',
        whatYouLearn: 'How to establish tiered delegation levels and structured checkpoint reviews to track outcomes without suffocating micromanagement.',
        operationalOutcome: 'Frees up 30% of executive time while elevating middle-management accountability.',
      },
      {
        number: '02',
        name: 'Key Talent Loyalty & Retention Guide',
        category: 'Talent Management',
        problem: 'Investing months training key staff only to watch them jump ship to competitors shortly after.',
        whatYouLearn: 'Designing vesting bonus structures, milestone rewards, and genuine recognition mechanisms tied to tenure.',
        operationalOutcome: 'Prolongs key talent retention and protects institutional knowledge.',
      },
      {
        number: '03',
        name: 'Remote & Hybrid Teams Guide',
        category: 'Modern Operations',
        problem: 'Constant anxiety over remote productivity and difficulty verifying output without disruptive check-ins.',
        whatYouLearn: 'Transitioning from "hours in seat" to "audited deliverables", with structured core collaboration hours.',
        operationalOutcome: 'High operational flexibility with strict accountability and deadline adherence.',
      },
      {
        number: '04',
        name: 'Hiring & Rapid Onboarding Guide (14 Days)',
        category: 'Team Building',
        problem: 'Protracted hiring pipelines followed by weeks of disorientation before new hires become productive.',
        whatYouLearn: 'Clear evaluation rubrics and a 14-day structured onboarding checklist setting expectations from day one.',
        operationalOutcome: 'Halves the ramp-up time for new hires to reach full productivity.',
      },
      {
        number: '05',
        name: 'Turnover Reduction Guide',
        category: 'Operational Stability',
        problem: 'High staff turnover that drains HR resources and multiplies recruitment and training expenses.',
        whatYouLearn: 'Diagnosing early exit signals, resolving workplace friction points before resignation, and conducting actionable exit reviews.',
        operationalOutcome: 'Lowers turnover rates and stabilizes annual hiring budgets.',
      },
      {
        number: '06',
        name: 'Burnout Prevention & Shift Balance Guide',
        category: 'Organizational Health',
        problem: 'Overburdening your best performers until exhaustion sets in and work quality degrades.',
        whatYouLearn: 'Fair shift allocation rules, identifying early fatigue indicators, and mandatory rotation schedules.',
        operationalOutcome: 'Maintains high team morale and consistent performance benchmarks.',
      },
      {
        number: '07',
        name: 'Target & KPI Management Guide',
        category: 'Performance & Growth',
        problem: 'Employees work hard all day, yet quarterly company goals are missed due to ambiguous priorities.',
        whatYouLearn: 'Drafting SMART KPIs directly linked to company profitability and tying them to clear reward tiers.',
        operationalOutcome: 'Aligns daily team effort directly with company growth and revenue objectives.',
      },
      {
        number: '08',
        name: 'Multi-Branch Scaling Guide',
        category: 'Expansion & Scale',
        problem: 'Opening a second or third branch dilutes operational control and causes quality discrepancies.',
        whatYouLearn: 'Standardizing attendance rules, workplace policies, and reporting cadences so every branch runs uniformly.',
        operationalOutcome: 'Enables rapid branch expansion without multiplying administrative chaos.',
      },
      {
        number: '09',
        name: 'Discipline & Workplace Policy Guide',
        category: 'Governance & Rules',
        problem: 'Arbitrary penalties sparking toxic disputes, or excessive leniency breeding tardiness and disrespect.',
        whatYouLearn: 'A progressive, legally compliant penalty and reward policy protecting management authority and employee rights.',
        operationalOutcome: 'A disciplined workplace governed by transparent rules, not personal mood.',
      },
      {
        number: '10',
        name: 'Conflict Resolution & Difficult Personalities Guide',
        category: 'Relationship Management',
        problem: 'Interpersonal friction among managers and staff poisoning team culture and dragging down productivity.',
        whatYouLearn: 'A formal protocol to document incidents, de-escalate tensions, and resolve disputes impartially.',
        operationalOutcome: 'Rapid de-escalation of workplace conflicts before they harm operational output.',
      },
    ],
    implementationSteps: {
      title: 'How do you apply these Blueprints in your company?',
      steps: [
        {
          step: 'Choose the guide matching your priority',
          description: 'Identify your most pressing challenge right now: tardiness, delegation, turnover, or branch scaling.',
        },
        {
          step: 'Download the PDF and review the playbook',
          description: 'Go through the step-by-step framework, evaluation rubrics, and recommended workplace rules inside the guide.',
        },
        {
          step: 'Apply the rules with your team using HumAi',
          description: "Roll out the policies with your managers and use HumAi's shifts, attendance, and tracking tools to enforce them daily.",
        },
      ],
    },
    cta: {
      title: 'Blueprints are included with your plan',
      subtitle: 'All plans, including Starter, include the full set of 10 PDF guides.',
      button: 'View Plans & Pricing',
    },
  },

  // 6. Solutions Page
  solutions: {
    meta: {
      title: 'Solutions by Role | HumAi — Clarity for Every Leader',
      description: 'Discover how HumAi solves operational headaches for Business Owners, HR Directors, Operations Leads, and Fast-Growing SMEs.',
    },
    hero: {
      badge: 'Tailored Solutions',
      title: 'Built to give every leader in your company clarity and speed',
      subtitle: 'A founder’s priorities differ from an HR director’s daily challenges and a field supervisor’s shift demands. HumAi delivers the exact tools each role needs.',
    },
    roles: [
      {
        id: 'business-owners',
        role: 'Business Owners & Founders',
        headline: 'Know everything that matters without waiting for weekly reports',
        subhead: 'The biggest hurdle for founders is losing real-time visibility across branches and getting bogged down in low-level administrative fires.',
        challenges: [
          'Relying on delayed manual reports that arrive long after problems occurred',
          'End-of-month payroll surprises and unbudgeted operational expenses',
          'Inability to monitor distant branch discipline without in-person visits',
        ],
        solutionWithHumai: [
          'Instant WhatsApp queries about attendance and costs while on the move',
          'Live visibility into multi-branch discipline at the touch of a button',
          'Strict double confirmation before any bonus or cash advance is disbursed',
        ],
        quote: '“HumAi gave me operational peace of mind. I now know what’s happening in my branches even when I am traveling.”',
      },
      {
        id: 'hr-managers',
        role: 'HR Managers & People Leads',
        headline: 'Cut repetitive administrative chores and focus on people',
        subhead: 'HR should build culture and develop talent, not waste 80% of their working hours reconciling attendance and answering repeat questions.',
        challenges: [
          'Spending up to a week every month auditing spreadsheets and leave balances',
          'Constant interruptions from staff asking about vacation days and deductions',
          'Missing onboarding documents and lost tracking of contract renewal dates',
        ],
        solutionWithHumai: [
          'An automated payroll engine calculating net pay accurately in minutes',
          'A self-service employee app letting staff check balances and payslips independently',
          'An encrypted cloud vault with in-app alerts 30 and 14 days before contracts, probation, and key documents expire',
        ],
        quote: '“Payroll that previously took 4 days of auditing now finishes in a few clicks with zero errors.”',
      },
      {
        id: 'operations-managers',
        role: 'Operations & Branch Managers',
        headline: 'Know who is present, absent, and late in real time',
        subhead: 'Operational success hinges on having the right staff in place for every shift on time, every single day.',
        challenges: [
          'Employees buddy-punching for coworkers or signing paper rosters fraudulently',
          'Surprise staffing shortages with no advance warning to arrange coverage',
          'Constantly malfunctioning fingerprint machines in physical stores and sites',
        ],
        solutionWithHumai: [
          'GPS Geofenced mobile clock-in preventing check-ins outside branch perimeters',
          'A live dashboard showing staffing levels and shift attendance in real time',
          'Instant supervisor alerts when team members are late or absent',
        ],
        quote: '“We eliminated attendance fraud completely and gained total clarity across all stores from the first minute of every shift.”',
      },
      {
        id: 'growing-smes',
        role: 'Growing SMEs',
        headline: 'Scale your business without multiplying administrative chaos',
        subhead: 'When an organization expands from 10 to 50 or 100 people, manual spreadsheets break down and operational chaos begins unless a real system is in place.',
        challenges: [
          'Enterprise software that is too expensive and requires months to install and configure',
          'Difficulty establishing consistent workplace policies during rapid team expansion',
          'Loss of investor and stakeholder confidence due to weak administrative governance',
        ],
        solutionWithHumai: [
          'A cloud-native platform that deploys in minutes with zero server or hardware costs',
          'Downloadable PDF management Blueprints providing clear structure and policy (all 10 included in every plan)',
          'Transparent, predictable pricing designed specifically for SME budgets',
        ],
        quote: '“HumAi enabled us to expand from 1 to 4 branches with the same management team and zero chaos.”',
      },
    ],
    cta: {
      title: 'Find the ideal solution for your company’s setup',
      button: 'Speak with an Operations Specialist',
    },
  },

  // 7. Pricing Page
  pricing: {
    meta: {
      title: 'Pricing & Plans | HumAi — Starter, Growth, Scale, Business',
      description: 'HumAi plans: Starter from 600 EGP/month or 6,000/year, Growth from 1,200 or 12,000, Scale from 2,000 or 20,000, and Business tailored to you. Every plan includes the full system with all features. Plans differ only by employee count and WhatsApp AI Assistant requests.',
    },
    hero: {
      badge: 'Straightforward pricing that scales with you',
      title: 'Clear plans. No surprises.',
      subtitle: 'Every plan includes the full system with all features. Plans differ only by employee count and monthly WhatsApp AI Assistant requests.',
    },
    billingToggle: {
      monthlyLabel: 'Monthly',
      annualLabel: 'Annual',
      annualSlogan: 'Pay for 10 months, get 12',
      currency: 'EGP',
      perMonth: '/ month',
      perYear: '/ year',
    },
    included: {
      title: 'Included in every plan',
      subtitle: 'Starter, Growth, Scale, and Business all include the full system with every feature. Choose a plan by employee count and monthly WhatsApp AI Assistant requests.',
      items: [
        'Employee records and GPS attendance, with one check-in per day or multiple check-ins',
        'Multi-day leave that excludes weekly days off and public holidays, with balances your company sets',
        'Weekly shift roster, manager-approved shift swaps, and a night-shift allowance your company sets',
        'Salary advances, plus targets and KPIs',
        'Monthly payroll for all employees in one go, with a CSV file for bank transfer, InstaPay, or Vodafone Cash',
        'Digital payslips with employee receipt confirmation',
        'Manager access limited to their direct team',
        'In-app alerts 30 and 14 days before contract, probation, national ID, residency, and passport expiry',
        'Guided setup checklist for new companies',
        'WhatsApp AI Assistant, within the monthly request allowance of the plan',
        'All 10 PDF Blueprints',
      ],
      ratesNote: 'Your company admin sets leave balances, social insurance and tax rates, and night-shift allowances according to your company’s policy.',
    },
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        employees: 'Up to 15 employees',
        description: 'Full system with every feature, for teams of up to 15 employees.',
        monthlyPrice: '600',
        annualPrice: '6,000',
        cta: 'Choose Starter',
        features: [
          'The full system with all features',
          'Up to 15 employees',
          'WhatsApp AI Assistant: 30 requests per month',
          '10 Blueprints (PDF guides)',
          'Basic technical support',
        ],
      },
      {
        id: 'growth',
        name: 'Growth',
        featured: true,
        badge: 'Best for most companies',
        employees: 'Up to 50 employees',
        description: 'Full system with every feature, for teams of up to 50 employees.',
        monthlyPrice: '1,200',
        annualPrice: '12,000',
        cta: 'Choose Growth',
        features: [
          'The full system with all features',
          'Up to 50 employees',
          'WhatsApp AI Assistant: 100 requests per month',
          '10 Blueprints (PDF guides)',
          'Priority support',
        ],
      },
      {
        id: 'scale',
        name: 'Scale',
        employees: 'Up to 100 employees',
        description: 'Full system with every feature, for teams of up to 100 employees.',
        monthlyPrice: '2,000',
        annualPrice: '20,000',
        cta: 'Choose Scale',
        features: [
          'The full system with all features',
          'Up to 100 employees',
          'WhatsApp AI Assistant: 200 requests per month',
          '10 Blueprints (PDF guides)',
          'Priority support',
        ],
      },
      {
        id: 'business',
        name: 'Business',
        employees: '100+ employees',
        description: 'Full system with every feature, for companies with more than 100 employees.',
        priceLabel: 'Contact us',
        cta: 'Contact us',
        features: [
          'The full system with all features',
          '100+ employees',
          'WhatsApp AI Assistant: 200+ requests per month',
          '10 Blueprints (PDF guides)',
          'Priority support',
        ],
      },
    ],
    footnotes: {
      request: 'A request is one message you send to the AI Assistant that it answers successfully, no matter how many actions it takes behind the scenes. The monthly limit applies to the whole company, not per user.',
      extraEmployee: 'Each extra employee above the plan limit: 50 EGP per month, or 500 EGP per year (billed as 10 months).',
      extraPack: 'If you reach your monthly request limit, you can buy an add-on pack: 1,000 messages for 200 EGP.',
      support: 'Basic technical support is included on every plan. Priority support starts from the Growth plan.',
      transparency: 'The Blueprints are practical, downloadable PDF management guides you apply in your company. They are not features inside the software. All plans include the full set of 10.',
      talkToSales: 'Talk to Sales',
    },
    faq: [
      {
        q: 'What is the difference between the plans?',
        a: 'Every plan includes the full system with all features, including attendance, leave, shifts, payroll, advances, KPIs, expiry alerts, and all 10 PDF Blueprints. Plans differ only by employee count and monthly WhatsApp AI Assistant requests: Starter covers up to 15 employees and 30 requests, Growth up to 50 and 100, Scale up to 100 and 200, and Business is for 100+ employees with 200+ requests.',
      },
      {
        q: 'Are there any hidden fees or setup charges?',
        a: 'No hidden fees and no setup charges. You pay the published plan price, and you can add extra employees or an extra AI message pack if you need them.',
      },
      {
        q: 'What if we go over the employee limit?',
        a: 'Each extra employee above the plan limit: 50 EGP per month, or 500 EGP per year (billed as 10 months).',
      },
      {
        q: 'What counts as a request, and what if we run out of our monthly allowance?',
        a: 'A request is one message you send to the AI Assistant that it answers successfully, no matter how many actions it takes behind the scenes. The monthly limit applies to the whole company, not per user. If you reach your monthly request limit, you can buy an add-on pack: 1,000 messages for 200 EGP.',
      },
      {
        q: 'Who can use the AI Assistant?',
        a: 'The WhatsApp AI Assistant is available to admins and managers only, not to all employees.',
      },
      {
        q: 'Do we need to buy fingerprint scanners or local servers?',
        a: 'Zero hardware. Employees check in on their smartphones within your verified GPS geofence boundary.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We support all local payment channels in Egypt: direct bank wire, InstaPay instant transfers, Vodafone Cash and mobile wallets, and major credit cards.',
      },
    ],
    cta: {
      title: 'Start managing your company with clarity today',
      subtitle: 'Our onboarding team in Cairo is ready to help you pick the right plan and activate your account on the same day.',
      button: 'Contact us to Get Started',
    },
  },

  // 8. Security Page
  security: {
    meta: {
      title: 'Security & Governance | HumAi — Powerful, Responsible AI',
      description: 'Learn about HumAi’s security standards: multi-tenant data isolation, granular manager permissions, and double confirmation for financial actions.',
    },
    hero: {
      badge: 'Security & Privacy',
      title: 'Your operational and financial data, strictly governed',
      subtitle: 'HumAi’s AI assistant was built as a responsible, audited execution tool that grants you operational speed while preserving absolute executive control.',
      mantra: '“Powerful AI. But strictly accountable.”',
    },
    pillars: [
      {
        title: 'Complete Multi-Tenant Data Isolation',
        description: 'Every organization’s data is partitioned in an isolated architectural environment with zero risk of cross-tenant exposure.',
        points: [
          'Encrypted database separation with unique tenant identifiers',
          'TLS 1.3 encryption in transit and AES-256 encryption at rest',
          'Automated daily backups to prevent operational data loss',
        ],
      },
      {
        title: 'Granular Role-Based Access Control (RBAC)',
        description: 'A hierarchical permissions model strictly defining what each role can view, edit, or approve.',
        points: [
          'Distinct privileges for Founders, HR Leads, and Branch Supervisors',
          'The AI assistant strictly verifies approved manager phone numbers',
          'Immediate rejection of requests originating from unregistered numbers',
        ],
      },
      {
        title: 'Double Confirmation for Financial Operations',
        description: 'The assistant never executes salary modifications or bonuses based on conversational prompts alone.',
        points: [
          'Presents a structured confirmation dialog detailing employee and amount',
          'Requires explicit approval before updating payroll records',
          'Permanently logs the incident in a tamper-proof audit trail',
        ],
      },
      {
        title: 'Deterministic Data Calls (Zero Hallucination)',
        description: 'The assistant never fabricates numbers; it queries your exact database records via deterministic API functions.',
        points: [
          'Direct queries returning only live database values',
          'Explicitly reports when requested data is not logged',
          'Strict architectural separation between conversational AI and mathematical payroll code',
        ],
      },
    ],
    clarifications: {
      title: 'Our Commitment to Transparency',
      items: [
        {
          claim: 'What We Guarantee',
          explanation: 'Strict data isolation, encryption, a guarantee that your private company data will never be used to train public AI models, and an immutable audit log for every transaction.',
        },
        {
          claim: 'What We Do Not Claim',
          explanation: 'We avoid misleading marketing slogans such as "100% unhackable" or unverified certification badges. Our security is grounded in modern software engineering best practices.',
        },
      ],
    },
    cta: {
      title: 'Have specific compliance questions for our technical team?',
      button: 'Contact Security & Technical Support',
    },
  },

  // 9. Resources Page
  resources: {
    meta: {
      title: 'Resources & Operational Knowledge | HumAi',
      description: 'Practical management guides, workplace policy templates, branch operations playbooks, and real-world AI use cases for businesses.',
    },
    hero: {
      badge: 'Resources & Knowledge Hub',
      title: 'Practical playbooks and tools to run your company like a pro',
      subtitle: 'Articles, policy templates, and operational systems crafted specifically for business owners and managers across Egypt and the Middle East.',
    },
    categories: [
      {
        name: 'Labor Laws & Workplace Policies',
        items: [
          {
            title: 'Calculating Overtime and Allowances Under Egyptian Labor Law',
            type: 'Management Guide',
            summary: 'A step-by-step breakdown of daytime, night-time, and holiday overtime calculations to ensure complete compliance.',
            tag: 'Labor Law',
          },
          {
            title: 'Standard Penalty & Reward Policy for SMEs',
            type: 'Policy Template',
            summary: 'A progressive workplace disciplinary matrix that maintains team standards while adhering to official labor bureau guidelines.',
            tag: 'Workplace Policy',
          },
        ],
      },
      {
        name: 'AI in Daily Operations',
        items: [
          {
            title: 'How an Executive WhatsApp Assistant Saves 15+ Hours Weekly',
            type: 'Case Breakdown',
            summary: 'An operational analysis of how leaders streamline routine inquiries and financial actions through direct WhatsApp commands.',
            tag: 'AI Operations',
          },
          {
            title: 'Chatbot vs Database-Connected Executive Assistant',
            type: 'Technical Overview',
            summary: 'Why generic conversational bots fail in business settings, and what makes a deterministic operational assistant effective.',
            tag: 'Artificial Intelligence',
          },
        ],
      },
      {
        name: 'Field Operations & Branch Management',
        items: [
          {
            title: '5 Steps to Eliminate Attendance Fraud Across Multiple Branches',
            type: 'Operations Guide',
            summary: 'How to utilize GPS geofencing and live branch telemetry to standardize team discipline across all locations.',
            tag: 'Branch Management',
          },
          {
            title: 'Flexible Shift Scheduling for Retail and Hospitality During Peak Seasons',
            type: 'Scheduling Playbook',
            summary: 'Tactics for distributing shift loads and rest periods during high-demand periods without incurring excessive overtime.',
            tag: 'Shift Scheduling',
          },
        ],
      },
    ],
    cta: {
      title: 'Ready to apply these best practices immediately in your business?',
      button: 'Start Using HumAi Today',
    },
  },

  // 10. Contact Page
  contact: {
    meta: {
      title: 'Contact & Book a Demo | HumAi — Get Started Today',
      description: 'Schedule a tailored walkthrough of HumAi and the WhatsApp AI assistant with our operations specialists, or message us directly on WhatsApp.',
    },
    hero: {
      badge: 'Direct Contact',
      title: 'Start your trial or book a guided demonstration for your team',
      subtitle: 'Our onboarding team in Cairo is ready to answer questions, guide you through the platform, and activate your account in minutes.',
    },
    form: {
      title: 'Request a Free Trial or Book a Demo',
      subtitle: 'Complete these quick details and an operations specialist will follow up within two business hours.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Ahmed Mahmoud',
      companyLabel: 'Company or Business Name',
      companyPlaceholder: 'e.g. Nile Distribution Co.',
      emailLabel: 'Work Email Address',
      emailPlaceholder: 'ahmed@company.com',
      phoneLabel: 'Phone Number (WhatsApp)',
      phonePlaceholder: '01000000000',
      employeesLabel: 'Approximate Team Size',
      employeesPlaceholder: 'Select team size',
      employeesOptions: ['1 - 10 employees', '11 - 30 employees', '31 - 70 employees', '71 - 150 employees', '150+ employees'],
      needsLabel: 'Primary Operational Focus',
      needsPlaceholder: 'e.g. Branch attendance, automated payroll, WhatsApp assistant trial...',
      submitButton: 'Submit & Request Immediate Follow-up',
      successTitle: 'Your request has been received!',
      successMessage: 'Thank you for reaching out to HumAi. An operations specialist will contact you on WhatsApp shortly.',
    },
    directWhatsApp: {
      title: 'Prefer direct WhatsApp messaging?',
      subtitle: 'Chat with us directly without filling out forms; an advisor will respond within minutes.',
      buttonText: 'Chat Directly on WhatsApp',
      number: '+20 100 000 0000',
      link: 'https://wa.me/201000000000',
    },
    whatHappensNext: {
      title: 'What happens after you submit?',
      steps: [
        'An operations advisor contacts you via WhatsApp to coordinate a 15-minute introductory call.',
        'We demonstrate the platform and AI assistant tailored to your branch layout and team structure.',
        'We assist you in importing employee data, setting up your first shift, and defining geofences to go live immediately.',
      ],
    },
  },
};
