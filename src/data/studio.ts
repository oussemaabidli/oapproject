import { ProcessStage, ServiceItem, TechGroup } from '../types/studio';

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    id: 'web-development',
    title: 'Web Development',
    summary: 'Modern, responsive, scalable websites and web applications.',
    description:
      'We engineer fast, accessible web experiences using modern component architectures, semantic markup, and clean front-end systems designed to perform across desktop, tablet, and mobile devices.',
    deliverables: [
      'Responsive web applications',
      'Company & product websites',
      'Interactive frontend architecture',
      'Performance & accessibility refinement',
    ],
  },
  {
    index: '02',
    id: 'custom-software',
    title: 'Custom Software',
    summary: 'Tailored business applications designed around operational requirements.',
    description:
      'When generic off-the-shelf software creates friction, we design and build purpose-built tools aligned with real business workflows, such as point-of-sale interfaces and internal management systems.',
    deliverables: [
      'Operational management software',
      'Point-of-sale & order workflows',
      'Role-specific internal portals',
      'Database-driven business logic',
    ],
  },
  {
    index: '03',
    id: 'saas-development',
    title: 'SaaS Development',
    summary: 'Complete software-as-a-service platforms.',
    description:
      'From initial data model to multi-role web interfaces, we build structured SaaS foundations incorporating authentication, permission boundaries, subscription-ready architecture, and maintainable APIs.',
    deliverables: [
      'Multi-role application ecosystems',
      'Shared authentication & RBAC',
      'Administrative dashboards',
      'Modular frontend & API architecture',
    ],
  },
  {
    index: '04',
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    summary: 'Professional interfaces and user experiences.',
    description:
      'We shape visual systems, information hierarchies, and interactive flows with restraint and clarity—turning complex technical workflows into interfaces that feel intuitive and intentional.',
    deliverables: [
      'Product interface design',
      'Interactive prototypes & flows',
      'Typography & design system foundations',
      'Responsive mobile & desktop layouts',
    ],
  },
  {
    index: '05',
    id: 'backend-engineering',
    title: 'Backend Engineering',
    summary: 'APIs, database architecture, authentication, and business logic.',
    description:
      'Reliable products depend on well-modeled data and predictable server boundaries. We architect relational databases, REST APIs, document workflows, and secure authentication layers.',
    deliverables: [
      'REST API design & implementation',
      'PostgreSQL & MySQL schema modeling',
      'Prisma ORM & query architecture',
      'Authentication & role validation',
    ],
  },
  {
    index: '06',
    id: 'ai-automation',
    title: 'AI & Automation',
    summary: 'Intelligent applications and automated workflows.',
    description:
      'We explore and build practical AI-assisted workflows—such as document-grounded Q&A concepts, guided study tooling, and structured process automation—focused on real utility rather than novelty.',
    deliverables: [
      'AI-powered product concepts',
      'Document-based workflow design',
      'Automated operational sequences',
      'Modern AI tool integration',
    ],
  },
  {
    index: '07',
    id: 'ecommerce-marketplaces',
    title: 'E-commerce & Marketplaces',
    summary: 'Digital commerce systems and marketplace platforms.',
    description:
      'We design connected marketplace architectures that bring together customers, verified sellers, quotation engines, inventory tracking, and administrative supervision under one coherent system.',
    deliverables: [
      'Customer & seller applications',
      'Request, offer & quotation flows',
      'Order & stock management',
      'Seller verification & oversight',
    ],
  },
  {
    index: '08',
    id: 'digital-product-development',
    title: 'Digital Product Development',
    summary: 'From initial concept and architecture to implementation and deployment.',
    description:
      'We partner across the full lifecycle of an ambitious idea—clarifying product scope, mapping technical architecture, designing the experience, engineering the software, and preparing it for launch.',
    deliverables: [
      'Concept framing & product strategy',
      'System architecture planning',
      'End-to-end engineering execution',
      'Validation & deployment preparation',
    ],
  },
];

export const TECH_STACK: TechGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    note: 'Interface architecture, responsive layouts, and interactive client engineering.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    id: 'backend',
    category: 'Backend',
    note: 'Server-side business logic, authentication layers, and structured APIs.',
    items: ['Node.js', 'Express', 'PHP', 'REST APIs'],
  },
  {
    id: 'database',
    category: 'Database',
    note: 'Relational schema design, ORM workflows, and managed backend services.',
    items: ['PostgreSQL', 'MySQL', 'Prisma', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Tools & Engineering',
    note: 'Version control, design systems, containerization, and modern delivery tooling.',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'Figma',
      'AI development tools',
      'Modern deployment infrastructure',
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Discover',
    summary: 'Understand the idea, business objectives, and user requirements.',
    detail:
      'Every engagement starts by examining the real operational context—who uses the system, what friction needs to disappear, and what makes the product genuinely useful rather than merely decorative.',
    outputs: ['Project brief & goals', 'User & role mapping', 'Scope clarity'],
  },
  {
    index: '02',
    title: 'Strategize',
    summary: 'Define architecture, technology, features, and project direction.',
    detail:
      'We select the right technical stack for the problem, outline relational data models, establish system boundaries, and prioritize milestones so development stays focused and sustainable.',
    outputs: ['Technical architecture', 'Data model blueprint', 'Feature roadmap'],
  },
  {
    index: '03',
    title: 'Design',
    summary: 'Develop the visual identity, interfaces, and user experience.',
    detail:
      'We craft cohesive visual languages, structured component layouts, and responsive interaction flows tailored to both brand character and day-to-day operational clarity.',
    outputs: ['Visual direction', 'UI/UX wireframes & screens', 'Responsive design system'],
  },
  {
    index: '04',
    title: 'Engineer',
    summary: 'Build the frontend, backend, database, and integrations.',
    detail:
      'Implementation focuses on clean, modular TypeScript/React interfaces, dependable API contracts, relational data integrity, and thoughtful handling of edge cases across every layer.',
    outputs: ['Frontend application', 'Backend API & logic', 'Database implementation'],
  },
  {
    index: '05',
    title: 'Validate',
    summary: 'Test functionality, security, responsiveness, and performance.',
    detail:
      'Before any release, critical workflows are exercised across desktop and mobile viewports—checking form validation, role boundaries, layout integrity, accessibility, and runtime speed.',
    outputs: ['Functional verification', 'Responsive & accessibility pass', 'Performance checks'],
  },
  {
    index: '06',
    title: 'Launch',
    summary: 'Deploy, monitor, and continuously improve the product.',
    detail:
      'We prepare clean production builds, structured deployment infrastructure, and documentation so the product enters real use smoothly and evolves deliberately over time.',
    outputs: ['Production deployment', 'Structured handover', 'Ongoing iteration'],
  },
];

export const PHILOSOPHY_PRINCIPLES = [
  {
    index: '01',
    title: 'Build with purpose',
    description:
      'Every screen, workflow, and endpoint exists to solve a concrete problem—never to pad a feature list or chase passing hype.',
  },
  {
    index: '02',
    title: 'Design with intention',
    description:
      'Restrained typography, disciplined spacing, and clear hierarchy make complex software feel calm, legible, and trustworthy.',
  },
  {
    index: '03',
    title: 'Engineer for scalability',
    description:
      'Clean relational schemas, typed contracts, and modular components allow products to grow without constant rewrites.',
  },
  {
    index: '04',
    title: 'Focus on real-world impact',
    description:
      'We measure software by how reliably it serves real workflows, operators, and users in everyday environments.',
  },
  {
    index: '05',
    title: 'Never stop innovating',
    description:
      'Alongside client and commercial engineering, we explore emerging software, AI, and hardware-software concepts to stay forward-looking.',
  },
];

export const PROJECT_TYPES = [
  'Web Application',
  'SaaS Platform',
  'Custom Business Software',
  'Marketplace / E-commerce',
  'UI/UX Product Design',
  'AI & Automation',
  'Backend & Database Engineering',
  'Concept / R&D Collaboration',
];

export const BUDGET_OPTIONS = [
  'To be discussed',
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
];
