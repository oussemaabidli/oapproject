import {
  AppRoute,
  ContactFormData,
  ContactFormErrors,
  ProjectFilterCategory,
  ProjectItem,
} from '../types/studio';

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const cleaned = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function parseRoute(pathname: string): AppRoute {
  const path = normalizePathname(pathname);

  if (path === '/') return { page: 'home' };
  if (path === '/projects') return { page: 'projects' };
  if (path.startsWith('/projects/')) {
    const slug = path.slice('/projects/'.length);
    if (slug && !slug.includes('/')) {
      return { page: 'project-detail', slug };
    }
    return { page: 'not-found', path };
  }
  if (path === '/services') return { page: 'services' };
  if (path === '/about') return { page: 'about' };
  if (path === '/process') return { page: 'process' };
  if (path === '/contact') return { page: 'contact' };

  return { page: 'not-found', path };
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectFilterCategory,
): ProjectItem[] {
  if (category === 'All') return projects;
  return projects.filter((project) =>
    project.filterCategories.includes(category),
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.projectType.trim()) {
    errors.projectType = 'Please select a project type.';
  }

  if (!data.description.trim()) {
    errors.description = 'Please share a brief description of your project.';
  } else if (data.description.trim().length < 20) {
    errors.description = 'Please include at least 20 characters describing your idea or goals.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getStatusToneClass(status: ProjectItem['status']): string {
  switch (status) {
    case 'Developed project':
      return 'text-[#93C5FD]';
    case 'Ongoing development':
      return 'text-[#F4F5F7]';
    case 'Development project':
      return 'text-[#D1D5DB]';
    case 'Product concept':
    case 'Experimental product concept':
      return 'text-[#9BA1AE]';
    default:
      return 'text-[#9BA1AE]';
  }
}
