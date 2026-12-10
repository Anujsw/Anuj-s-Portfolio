import {
  FAQ_ITEMS,
  PROCESS_CARDS,
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  RESUME_ENTRIES,
  RESUME_TOOLS,
  SERVICES,
  TECH_STACK,
  filterProjects,
} from '../src/data/portfolio';
import type { ProjectCategory, ProjectItem, ServiceItem } from '../src/data/portfolio';

/**
 * The backend reads its content from the same module the frontend uses, so the
 * site and the API can never disagree about a project, service or CV link.
 */
export const API_ROUTES = [
  'GET /api/health',
  'GET /api/portfolio',
  'GET /api/projects?category=AI%20%26%20Vision',
  'GET /api/projects/:slug',
  'GET /api/services',
  'GET /api/services/:serviceId',
  'GET /api/process',
  'GET /api/resume',
  'GET /api/faq',
  'GET /api/stats',
  'POST /api/contact',
  'GET /api/inquiries (admin token)',
  'DELETE /api/inquiries/:id (admin token)',
];

export function content() {
  return {
    profile: PROFILE,
    techStack: TECH_STACK,
    counts: {
      projects: PROJECTS.length,
      services: SERVICES.length,
      faq: FAQ_ITEMS.length,
      experience: RESUME_ENTRIES.length,
    },
    routes: [
      '/',
      '/works',
      '/works/:slug',
      '/capabilities',
      '/capabilities/:serviceId',
      '/about',
      '/contact',
    ],
  };
}

export function isProjectCategory(value: string): value is ProjectCategory {
  return (PROJECT_CATEGORIES as string[]).includes(value);
}

export function projectsByCategory(category?: string): ProjectItem[] {
  if (!category || !isProjectCategory(category)) {
    return filterProjects(PROJECTS, 'All');
  }
  return filterProjects(PROJECTS, category);
}

export function findProject(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.id === slug);
}

export function findService(serviceId: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.id === serviceId);
}

export function services(): ServiceItem[] {
  return SERVICES;
}

export function processCards() {
  return PROCESS_CARDS;
}

export function resume() {
  return {
    entries: RESUME_ENTRIES,
    tools: RESUME_TOOLS,
    cvs: [
      { label: 'Latest CV (PDF)', url: PROFILE.primaryCvUrl },
      { label: 'Detailed CV (PDF)', url: PROFILE.secondaryCvUrl },
    ],
  };
}

export function faq() {
  return FAQ_ITEMS;
}
