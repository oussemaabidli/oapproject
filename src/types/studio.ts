export type ProjectStatus =
  | 'Ongoing development'
  | 'Developed project'
  | 'Development project'
  | 'Product concept'
  | 'Experimental product concept';

export type ProjectFilterCategory =
  | 'All'
  | 'Web Applications'
  | 'SaaS & Platforms'
  | 'Business Software'
  | 'AI & Innovation'
  | 'Product Concepts';

export type ProjectSlug =
  | 'talel'
  | 'aop-restaurant-pos'
  | 'pawsley'
  | 'unimind'
  | 'digital-portfolio-device';

export interface ProjectVisualSlide {
  id: string;
  label: string;
  caption: string;
  kind: 'image' | 'diagram';
  imageSrc?: string;
  alt?: string;
  diagramType?: ProjectSlug;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: ProjectSlug;
  name: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  status: ProjectStatus;
  shortDescription: string;
  description: string;
  objective: string;
  isConcept: boolean;
  components?: string[];
  featuresLabel: string;
  features: string[];
  technologies: string[];
  challenges: {
    title: string;
    detail: string;
  }[];
  processSteps: {
    phase: string;
    summary: string;
  }[];
  heroImage: string;
  heroAlt: string;
  gallery: ProjectVisualSlide[];
  featured: boolean;
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
}

export interface TechGroup {
  id: string;
  category: string;
  note: string;
  items: string[];
}

export interface ProcessStage {
  index: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  projectType: string;
  budget: string;
  description: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type AppRoute =
  | { page: 'home' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'services' }
  | { page: 'about' }
  | { page: 'process' }
  | { page: 'contact' }
  | { page: 'not-found'; path: string };
