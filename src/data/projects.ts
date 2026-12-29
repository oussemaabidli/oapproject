import { ProjectFilterCategory, ProjectItem } from '../types/studio';

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'Web Applications',
  'SaaS & Platforms',
  'Business Software',
  'AI & Innovation',
  'Product Concepts',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'talel',
    index: '01',
    slug: 'talel',
    name: 'Talel',
    categoryLabel: 'Automotive Marketplace / SaaS Platform',
    filterCategories: ['SaaS & Platforms', 'Web Applications'],
    status: 'Ongoing development',
    shortDescription:
      'A Tunisian automotive spare-parts marketplace connecting vehicle owners with verified automotive businesses through a structured multi-application platform.',
    description:
      'Talel is a Tunisian automotive spare-parts marketplace designed to connect customers with verified automotive businesses through a structured digital platform. Rather than a single storefront, it is engineered as a connected marketplace ecosystem spanning customer requests, verified sellers, administrative oversight, and a shared API and database layer.',
    objective:
      'Replace fragmented, informal spare-parts sourcing with a structured, role-separated digital ecosystem where part requests, quotations, verification records, inventory workflows, and orders move through a reliable relational backend.',
    isConcept: false,
    components: [
      'Customer application',
      'Seller application',
      'Administration and host dashboard',
      'Shared authentication system',
      'Dedicated backend API',
      'PostgreSQL database',
    ],
    featuresLabel: 'Main Features',
    features: [
      'Customer vehicle and spare-part requests',
      'Seller verification and business registration',
      'Seller offers and quotations',
      'Order management workflows',
      'Inventory and stock workflows',
      'Business document management',
      'Notifications and structured communication',
      'Administrative supervision and review queues',
      'Role-based access management across platform surfaces',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'REST APIs',
      'Modern authentication architecture',
    ],
    challenges: [
      {
        title: 'Multi-role platform boundaries',
        detail:
          'Separating customer, seller, and administrator interfaces while sharing authentication, validation rules, and data contracts through a single API without leaking privileged operations.',
      },
      {
        title: 'Structured verification and quotation lifecycle',
        detail:
          'Modeling business documents, seller approval states, vehicle part requests, competing offers, and resulting orders inside a normalized PostgreSQL schema managed with Prisma.',
      },
      {
        title: 'Long-term architectural maintainability',
        detail:
          'Designing clear REST API boundaries and TypeScript types across client and server so ongoing features such as stock workflows and notifications evolve cleanly.',
      },
    ],
    processSteps: [
      {
        phase: 'Domain Modeling',
        summary: 'Mapped marketplace roles, vehicle request lifecycles, seller verification states, and order transitions.',
      },
      {
        phase: 'Database & API Architecture',
        summary: 'Structured the PostgreSQL schema via Prisma alongside dedicated REST endpoints and role-based access middleware.',
      },
      {
        phase: 'Multi-Surface Interfaces',
        summary: 'Building distinct React and TypeScript workspaces for customers, sellers, and platform administrators.',
      },
      {
        phase: 'Ongoing Iteration',
        summary: 'Continuously refining document handling, notification flows, inventory management, and end-to-end reliability.',
      },
    ],
    heroImage: '/src/assets/images/project_talel_showcase_1798555752735.jpg',
    heroAlt: 'Precision-machined automotive gear assembly and ventilated brake rotor symbolizing the Talel automotive marketplace',
    gallery: [
      {
        id: 'talel-visual',
        label: 'Platform Visual Direction',
        caption: 'Precision automotive industrial aesthetic guiding the Talel marketplace brand.',
        kind: 'image',
        imageSrc: '/src/assets/images/project_talel_showcase_1798555752735.jpg',
        alt: 'Precision-machined automotive components lit on obsidian slate',
      },
      {
        id: 'talel-diagram',
        label: 'Ecosystem Architecture',
        caption: 'Structural overview of the customer, seller, and admin applications connected through a shared API and PostgreSQL database.',
        kind: 'diagram',
        diagramType: 'talel',
      },
    ],
    featured: true,
  },
  {
    id: 'aop-restaurant-pos',
    index: '02',
    slug: 'aop-restaurant-pos',
    name: 'AOP Restaurant POS',
    categoryLabel: 'Business Management Software / Point of Sale',
    filterCategories: ['Business Software', 'Web Applications'],
    status: 'Developed project',
    shortDescription:
      'A database-driven restaurant point-of-sale and operational management application designed to streamline orders, menu organization, and daily workflows.',
    description:
      'AOP Restaurant POS is a restaurant point-of-sale and management application built to simplify daily restaurant operations through a focused digital interface. It combines a fast React frontend with a structured PHP and MySQL backend tailored to order handling and menu administration.',
    objective:
      'Provide hospitality staff with a clear, business-oriented digital interface for processing orders, organizing products and menus, and keeping operational data synchronized in a relational database.',
    isConcept: false,
    featuresLabel: 'Core Highlights',
    features: [
      'Restaurant operational workflows',
      'Digital order management',
      'Dedicated point-of-sale interface',
      'Product and menu management',
      'Business-oriented interface design',
      'Database-driven application architecture',
    ],
    technologies: ['React', 'JavaScript', 'PHP', 'MySQL', 'HTML', 'CSS'],
    challenges: [
      {
        title: 'Operational clarity under service pace',
        detail:
          'Structuring the POS interface so menu selection, order composition, and status updates remain scannable and unambiguous during busy restaurant shifts.',
      },
      {
        title: 'Frontend-to-database synchronization',
        detail:
          'Connecting a stateful React interface to PHP endpoints backed by MySQL so menu changes and recorded orders stay consistent across sessions.',
      },
    ],
    processSteps: [
      {
        phase: 'Workflow Mapping',
        summary: 'Defined front-of-house ordering steps, menu categories, and administrative product management needs.',
      },
      {
        phase: 'Schema & PHP Backend',
        summary: 'Built relational MySQL tables and server-side PHP logic to persist menu records and order entries.',
      },
      {
        phase: 'POS Interface Implementation',
        summary: 'Crafted a responsive React interface focused on rapid navigation and business legibility.',
      },
      {
        phase: 'Verification',
        summary: 'Validated order creation, menu updates, and relational persistence across typical operational flows.',
      },
    ],
    heroImage: '/src/assets/images/project_aop_pos_showcase_1798555752754.jpg',
    heroAlt: 'Minimalist matte black touchscreen point-of-sale terminal on a honed dark stone restaurant counter',
    gallery: [
      {
        id: 'aop-visual',
        label: 'Environment Context',
        caption: 'Visual representation of the minimalist touchscreen counter experience designed for hospitality operations.',
        kind: 'image',
        imageSrc: '/src/assets/images/project_aop_pos_showcase_1798555752754.jpg',
        alt: 'Modern restaurant counter with matte black POS terminal',
      },
      {
        id: 'aop-diagram',
        label: 'Operational Workflow',
        caption: 'Data flow from menu catalog and order capture through the PHP service layer to MySQL storage.',
        kind: 'diagram',
        diagramType: 'aop-restaurant-pos',
      },
    ],
    featured: true,
  },
  {
    id: 'pawsley',
    index: '03',
    slug: 'pawsley',
    name: 'Pawsley',
    categoryLabel: 'Web Application / Digital Platform',
    filterCategories: ['Web Applications'],
    status: 'Development project',
    shortDescription:
      'A modern web application project built on a React component architecture paired with Supabase backend services.',
    description:
      'Pawsley is a web application development project built with a modern React-based architecture and Supabase. The project emphasizes clean frontend engineering, modular component composition, and direct integration with modern cloud-hosted database and backend primitives.',
    objective:
      'Establish a clean, maintainable web application foundation using React and Supabase that can grow iteratively without heavy infrastructure overhead.',
    isConcept: false,
    featuresLabel: 'Implemented Technical Focus',
    features: [
      'Modular React frontend architecture',
      'Supabase backend and database integration',
      'Responsive web application layout structure',
      'Structured component state and frontend routing patterns',
    ],
    technologies: ['React', 'JavaScript', 'TypeScript', 'Supabase'],
    challenges: [
      {
        title: 'Lean frontend-backend integration',
        detail:
          'Structuring React data-fetching and UI components cleanly around Supabase services while keeping client logic modular and predictable.',
      },
      {
        title: 'Iterative feature readiness',
        detail:
          'Maintaining a disciplined component hierarchy so additional platform features can be integrated without refactoring core views.',
      },
    ],
    processSteps: [
      {
        phase: 'Architecture Setup',
        summary: 'Initialized the React application structure and configured Supabase as the primary backend layer.',
      },
      {
        phase: 'Component Engineering',
        summary: 'Developed reusable UI sections and responsive layouts grounded in clean frontend practices.',
      },
      {
        phase: 'Active Development',
        summary: 'Refining implemented flows and visual hierarchy strictly based on real, verified requirements.',
      },
    ],
    heroImage: '/src/assets/images/project_pawsley_showcase_1798555753245.jpg',
    heroAlt: 'Minimalist dark aluminum laptop angled on a dark matte stone plinth representing the Pawsley web application',
    gallery: [
      {
        id: 'pawsley-visual',
        label: 'Platform Presentation',
        caption: 'Representative studio framing reflecting the clean, modern web direction of Pawsley.',
        kind: 'image',
        imageSrc: '/src/assets/images/project_pawsley_showcase_1798555753245.jpg',
        alt: 'Dark laptop on charcoal stone plinth under minimalist studio light',
      },
      {
        id: 'pawsley-diagram',
        label: 'Application Stack',
        caption: 'Architectural overview of the React client modules connected to Supabase services.',
        kind: 'diagram',
        diagramType: 'pawsley',
      },
    ],
    featured: true,
  },
  {
    id: 'unimind',
    index: '04',
    slug: 'unimind',
    name: 'UniMind',
    categoryLabel: 'AI / EdTech / SaaS Concept',
    filterCategories: ['AI & Innovation', 'SaaS & Platforms', 'Product Concepts'],
    status: 'Product concept',
    shortDescription:
      'A proposed AI-powered university companion concept exploring document-grounded study assistance, structured revision, and academic planning.',
    description:
      'UniMind is a proposed AI-powered university companion concept designed to help students learn, organize, and manage their academic lives. It is presented strictly as an innovation and product concept—not a completed commercial product—exploring how document-aware AI workflows could unify study planning and active recall.',
    objective:
      'Design a cohesive product blueprint that brings fragmented university study materials, PDF notes, revision exercises, and exam schedules into a single intelligent academic workspace.',
    isConcept: true,
    featuresLabel: 'Conceptual Features',
    features: [
      'AI academic assistant concept',
      'PDF-based learning and question answering',
      'AI-generated quizzes and practice exercises',
      'Interactive flashcards for active recall',
      'Structured exam preparation workflows',
      'Study planning and scheduling tools',
      'Academic progress tracking',
      'University productivity workspace',
    ],
    technologies: [
      'Conceptual Product Design',
      'AI Workflow Architecture',
      'Document Retrieval Patterns',
      'SaaS UX Strategy',
    ],
    challenges: [
      {
        title: 'Grounded, trustworthy academic answers',
        detail:
          'Conceptualizing workflows where responses anchor directly to uploaded course PDFs rather than ungrounded general answers.',
      },
      {
        title: 'Balancing automation with real learning',
        detail:
          'Designing revision flows—quizzes, flashcards, and spaced planning—that encourage active comprehension rather than passive consumption.',
      },
    ],
    processSteps: [
      {
        phase: 'Concept Definition',
        summary: 'Identified core friction points in university study organization, revision, and document review.',
      },
      {
        phase: 'Feature & Flow Architecture',
        summary: 'Outlined how PDF ingestion, Q&A, quizzes, flashcards, and scheduling connect in one workspace.',
      },
      {
        phase: 'UX Direction',
        summary: 'Explored calm, distraction-free SaaS interface patterns built for sustained academic focus.',
      },
    ],
    heroImage: '/src/assets/images/project_unimind_showcase_1798555754376.jpg',
    heroAlt: 'Translucent smoked glass geometric layers refracting focused electric blue light representing UniMind',
    gallery: [
      {
        id: 'unimind-visual',
        label: 'Concept Visual Language',
        caption: 'Layered glass geometry representing structured synthesis across academic documents and revision pathways.',
        kind: 'image',
        imageSrc: '/src/assets/images/project_unimind_showcase_1798555754376.jpg',
        alt: 'Layered smoked glass geometric sculpture with cobalt light refraction',
      },
      {
        id: 'unimind-diagram',
        label: 'Proposed Learning Loop',
        caption: 'Conceptual workflow illustrating document ingestion, grounded Q&A, active recall tools, and progress tracking.',
        kind: 'diagram',
        diagramType: 'unimind',
      },
    ],
    featured: true,
  },
  {
    id: 'digital-portfolio-device',
    index: '05',
    slug: 'digital-portfolio-device',
    name: 'Digital Portfolio Device',
    categoryLabel: 'Hardware / Software Innovation',
    filterCategories: ['Product Concepts'],
    status: 'Experimental product concept',
    shortDescription:
      'An experimental hybrid media presentation device concept uniting custom hardware design with a dedicated software operating interface.',
    description:
      'The Digital Portfolio Device is an experimental product concept exploring a hybrid digital photo and media presentation object. It pairs a physical enclosure and display system with a custom software interface designed for organizing, viewing, and projecting digital media collections.',
    objective:
      'Explore the intersection of industrial product design and tailored software interfaces by conceptualizing a standalone object for curating and presenting visual albums beyond standard laptops or phones.',
    isConcept: true,
    featuresLabel: 'Conceptual Features',
    features: [
      'Integrated physical display screen',
      'Custom operating interface concept',
      'Digital photo and video album curation',
      'Local file organization workflows',
      'HDMI external display support',
      'Integrated projector concept',
      'Wireless connectivity for media transfer',
    ],
    technologies: [
      'Hardware-Software Integration Concept',
      'Embedded UI Design',
      'Media Organization Workflows',
      'Industrial Product Framing',
    ],
    challenges: [
      {
        title: 'Physical-to-digital interaction harmony',
        detail:
          'Conceptualizing a focused operating interface tailored to a compact dedicated display rather than shrinking a desktop file manager.',
      },
      {
        title: 'Multi-mode presentation output',
        detail:
          'Thinking through clean transitions between the integrated display, wired HDMI external monitors, and the conceptual integrated projector.',
      },
    ],
    processSteps: [
      {
        phase: 'Hardware Concept Framing',
        summary: 'Defined physical form factors, screen integration, I/O considerations, and projection capabilities.',
      },
      {
        phase: 'Interface Direction',
        summary: 'Mapped album navigation, file sorting, and presentation modes for a dedicated OS-style UI.',
      },
      {
        phase: 'Experimental Documentation',
        summary: 'Captured architectural relationships between optics, connectivity, storage, and display layers.',
      },
    ],
    heroImage: '/src/assets/images/project_digital_device_showcase_1798555755319.jpg',
    heroAlt: 'Minimalist matte black CNC aluminum hybrid display and projector hardware concept resting on volcanic slate',
    gallery: [
      {
        id: 'device-visual',
        label: 'Industrial Concept Study',
        caption: 'Exploratory hardware render depicting an anodized aluminum body, recessed screen, and side projector lens aperture.',
        kind: 'image',
        imageSrc: '/src/assets/images/project_digital_device_showcase_1798555755319.jpg',
        alt: 'CNC black aluminum hybrid display and projector concept device',
      },
      {
        id: 'device-diagram',
        label: 'System Block Concept',
        caption: 'Experimental architecture connecting the custom operating UI, storage, wireless link, display, HDMI, and projector module.',
        kind: 'diagram',
        diagramType: 'digital-portfolio-device',
      },
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1],
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0],
  };
}
