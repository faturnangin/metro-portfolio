export type ProjectCategory = 'All' | 'Marketplace' | 'ERP' | 'AI';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  problem: string;
  architecture: string;
  decision: string;
  tradeoff: string;
  metric: string;
  impact: string[];
  stack: string[];
  tone: 'accent' | 'deep' | 'glass' | 'hot';
  image: string;
  year: string;
  role: string;
}

export const PROFILE = {
  name: 'faturnangin',
  initials: 'FN',
  role: 'Fullstack Developer',
  headlineTop: 'Retail, Finance',
  headlineAccent: '& AI-Native Delivery.',
  experience: '3+ Years',
  email: 'sbfatur@gmail.com',
  github: 'https://github.com/faturnangin',
  location: 'Bali, Indonesia · Remote Friendly',
  availability: 'Available for projects, hiring & consulting',
  bio: 'Fullstack developer with 3+ years of experience turning real retail & finance business needs into reliable web marketplaces and ERP systems. I combine deep domain understanding with native AI & agentic coding to deliver software that actually fits operations.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'marketplace',
    title: 'Multi-Vendor Marketplace Web',
    category: 'Marketplace',
    year: '2025',
    role: 'Lead Fullstack Developer',
    tone: 'accent',
    image: '/projects/marketplace.jpg',
    summary:
      'End-to-end commerce platform supporting multi-store catalogs, split-payment checkout, escrow settlement, and merchant analytics.',
    problem:
      'Independent retail merchants needed a unified web marketplace capable of handling variant inventory, shipping calculations, and automated payout reconciliation without manual spreadsheets.',
    architecture:
      'Built with Next.js App Router, PostgreSQL transactional inventory locking, webhook-verified payment gateways, and role-scoped merchant dashboards with real-time order state machines.',
    decision:
      'Used PostgreSQL row-level locking inside checkout transactions instead of eventual consistency so high-demand SKUs never oversell.',
    tradeoff:
      'Slightly stricter lock serialization on hot SKUs in exchange for guaranteed stock & payout ledger integrity.',
    metric: '0 oversells · ~60% faster closing',
    impact: [
      'Zero overselling under concurrent checkout spikes via row-level locks',
      'Automated merchant payout ledger reducing finance closing time by ~60%',
      'Fast mobile-first storefront with sub-second catalog filtering',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Payment Webhook', 'Tailwind CSS'],
  },
  {
    id: 'erp',
    title: 'Retail & Finance ERP Platform',
    category: 'ERP',
    year: '2024',
    role: 'Fullstack Engineer',
    tone: 'deep',
    image: '/projects/erp.jpg',
    summary:
      'Integrated ERP suite combining POS inventory sync, purchasing workflows, double-entry general ledger, and multi-branch reporting.',
    problem:
      'Multi-outlet retail operations suffered from disconnected POS stock counts, delayed AP/AR reporting, and error-prone manual journal entries across finance teams.',
    architecture:
      'Modular monorepo with strict double-entry accounting invariants, approval-gated purchase orders, RBAC permissions per branch, and scheduled reconciliation jobs.',
    decision:
      'Enforced immutable double-entry journal rows at the database layer rather than updating mutable balance columns.',
    tradeoff:
      'Reporting queries require indexed aggregation/materialized views, but every balance is 100% auditable and reversible.',
    metric: '100% auditable ledger',
    impact: [
      'Unified real-time stock & journal sync across branches',
      'Audit-ready double-entry ledger with immutable transaction history',
      'Approval workflow preventing unauthorized POs and refunds',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST / GraphQL', 'RBAC', 'Docker'],
  },
  {
    id: 'ai-adapter',
    title: 'Agentic Coding & AI Integration',
    category: 'AI',
    year: '2026',
    role: 'AI-Native Engineer',
    tone: 'hot',
    image: '/projects/ai-adapter.jpg',
    summary:
      'Adopting AI natively through agentic coding workflows to accelerate delivery of complex ERP & marketplace features — alongside practical AI integrations inside production apps.',
    problem:
      'Traditional delivery cycles for ERP modules, financial reports, and UI libraries are slow and repetitive, while naive AI usage risks inconsistent architecture and subtle bugs.',
    architecture:
      'A disciplined human-in-the-loop agentic workflow: clear domain specs, structured task decomposition, automated TypeScript/build verification, and careful code review before shipping.',
    decision:
      'Paired spec-first domain modeling with agentic coding loops and automated build checks instead of blind code generation.',
    tradeoff:
      'Upfront time spent writing crisp domain rules pays back with faster, cleaner iterations and far fewer production regressions.',
    metric: '2–3× faster spec-to-UI',
    impact: [
      'Significantly faster iteration from specification to tested production UI',
      'Strict engineering guardrails ensuring ledger and business-logic accuracy',
      'Hands-on experience integrating LLM features into web applications',
    ],
    stack: ['Agentic Coding', 'AI Integration', 'Spec-Driven Dev', 'TypeScript', 'Automated QA', 'Code Review'],
  },
  {
    id: 'reconciliation',
    title: 'Finance Reconciliation Engine',
    category: 'ERP',
    year: '2025',
    role: 'Backend & UI Engineer',
    tone: 'glass',
    image: '/projects/reconciliation.jpg',
    summary:
      'Automated bank statement and payment gateway matcher highlighting fee discrepancies, duplicate charges, and unsettled payouts.',
    problem:
      'Finance analysts spent days matching thousands of gateway payout lines against internal order ledgers every billing cycle.',
    architecture:
      'Deterministic matching pipeline paired with AI-assisted fuzzy exception grouping, exportable CSV/PDF audit packs, and Metro-inspired review tables with pagination.',
    decision:
      'Kept exact matching 100% deterministic in SQL/TypeScript and limited AI strictly to grouping fuzzy exceptions for human review.',
    tradeoff:
      'Analysts review flagged anomalies manually, guaranteeing zero silent auto-adjustments on financial statements.',
    metric: 'Days → minutes weekly',
    impact: [
      'Cut weekly payout reconciliation effort from days to minutes',
      'Instant anomaly flagging for fee mismatches and chargebacks',
      'Clear paginated audit trail for external accountants',
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'CSV/PDF Export', 'Cron Jobs', 'AI Triage'],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    label: 'frontend',
    items: [
      { name: 'Next.js / React', level: 'Production' },
      { name: 'TypeScript', level: 'Production' },
      { name: 'Tailwind CSS', level: 'Production' },
      { name: 'Design Systems & UI', level: 'Specialist' },
    ],
  },
  {
    id: 'backend',
    label: 'backend',
    items: [
      { name: 'Node.js / REST / API', level: 'Production' },
      { name: 'PostgreSQL & Indexing', level: 'Production' },
      { name: 'Auth, RBAC & Audit Logs', level: 'Production' },
      { name: 'Redis, Queues & Cron', level: 'Proficient' },
    ],
  },
  {
    id: 'domain',
    label: 'retail & finance',
    items: [
      { name: 'Double-Entry Ledger', level: 'Specialist' },
      { name: 'Multi-Vendor Settlement', level: 'Specialist' },
      { name: 'POS & Inventory Locking', level: 'Production' },
      { name: 'Payment Webhooks & POs', level: 'Production' },
    ],
  },
  {
    id: 'ai',
    label: 'ai & agentic',
    items: [
      { name: 'Agentic Coding Workflow', level: 'Specialist' },
      { name: 'AI Integration in Apps', level: 'Production' },
      { name: 'Spec-Driven Delivery', level: 'Specialist' },
      { name: 'AI-Assisted Testing & Review', level: 'Production' },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: '2024 — Present',
    role: 'Fullstack Developer & Independent Consultant',
    domain: 'Retail · Finance · AI-Native',
    summary:
      'Translating user and operational business requirements directly into web marketplaces, ERP modules, and finance dashboards — pairing strong domain knowledge with disciplined agentic coding workflows.',
    highlights: ['Business-to-System Design', 'ERP & Ledger Design', 'Agentic Coding'],
  },
  {
    period: '2022 — 2024',
    role: 'Fullstack Software Engineer',
    domain: 'Retail Operations & ERP',
    summary:
      'Built end-to-end merchant portals, inventory management, purchasing approval flows, and payment integrations across high-volume retail systems.',
    highlights: ['PostgreSQL Transactions', 'Multi-Branch POS Sync', 'Design Systems'],
  },
];

export const SERVICES = [
  {
    id: 'project',
    eyebrow: 'End-to-End Delivery',
    title: 'Project Development',
    description:
      'Custom marketplace web apps, ERP modules, and finance dashboards delivered faster through disciplined agentic coding and clean architecture.',
    points: ['Database & API architecture', 'Responsive Metro/modern UI', 'Production deployment & handover'],
    tone: 'accent' as const,
  },
  {
    id: 'hiring',
    eyebrow: 'Full-Time / Contract',
    title: 'Team Hiring',
    description:
      '3+ years of fullstack ownership grounded in retail & finance domain knowledge — turning business goals into clean systems faster with AI-native workflows.',
    points: ['Strong business & domain intuition', 'TypeScript, SQL & ledger rigor', 'AI-native productivity & quality'],
    tone: 'deep' as const,
  },
  {
    id: 'consulting',
    eyebrow: 'Advisory & Audits',
    title: 'Technical Consulting',
    description:
      'Pragmatic guidance on ERP data modeling, payment/ledger integrity, scaling bottlenecks, and adopting agentic AI workflows in your team.',
    points: ['Architecture & schema review', 'Agentic workflow & AI adoption', 'Performance & UX audits'],
    tone: 'glass' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Business',
    titleId: 'Pahami Bisnis',
    desc: 'Clarify real user goals, operational pain points, and approval flows before writing code.',
    descId: 'Memahami tujuan user, kendala operasional, dan alur approval sebelum mulai coding.',
  },
  {
    step: '02',
    title: 'Domain & Schema Design',
    titleId: 'Desain Domain & Skema',
    desc: 'Model relational ledgers, inventory rules, RBAC permissions, and edge cases cleanly.',
    descId: 'Merancang ledger relasional, aturan stok, izin RBAC, dan edge case dengan rapi.',
  },
  {
    step: '03',
    title: 'Agentic Build & Test',
    titleId: 'Build Agentic & Uji',
    desc: 'Execute fast with AI-native agentic coding backed by strict TypeScript & build checks.',
    descId: 'Eksekusi cepat memakai agentic coding yang disertai verifikasi TypeScript & build ketat.',
  },
  {
    step: '04',
    title: 'Ship & Iterate',
    titleId: 'Rilis & Iterasi',
    desc: 'Deploy to production, monitor real usage, and refine features with direct stakeholder feedback.',
    descId: 'Deploy ke produksi, pantau penggunaan nyata, dan sempurnakan berdasarkan feedback.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'f1',
    question: 'What kind of engagements are you open to?',
    answer:
      'I am currently open to freelance/custom software projects (marketplace, ERP, finance tools, AI app integration), full-time or contract fullstack hiring, and technical consulting.',
  },
  {
    id: 'f2',
    question: 'What sets your approach apart when building business systems?',
    answer:
      'I start by understanding the real operational and business needs behind every feature — especially in retail and finance where ledger accuracy, approvals, and edge cases matter. Once the domain spec is crystal clear, I use agentic coding to implement, test, and ship it much faster without compromising quality.',
  },
  {
    id: 'f3',
    question: 'Can you work with an existing codebase or build from scratch?',
    answer:
      'Both. I can architect and build a new Next.js / Node.js / PostgreSQL system from scratch, or join an existing team to ship features faster, add ERP/payment modules, and integrate AI capabilities.',
  },
];
