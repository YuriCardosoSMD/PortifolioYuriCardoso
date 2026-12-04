import type { ProjectCategory, ProjectStatus, RoutePage } from '../types';

export interface ProjectRouteFilters {
  category: ProjectCategory | 'all';
  status: ProjectStatus | 'all';
  tech: string | null;
}

export interface RouteState {
  page: RoutePage;
  projectSlug?: string;
  filters: ProjectRouteFilters;
}

export interface ParsedRoute {
  route: RouteState;
  replaceUrl?: string;
}

const DEFAULT_FILTERS: ProjectRouteFilters = {
  category: 'all',
  status: 'all',
  tech: null,
};

const VALID_CATEGORIES = new Set<ProjectCategory>([
  'web-fullstack',
  'ai-automation',
  'data',
  'interactive',
]);

const VALID_STATUSES = new Set<ProjectStatus>(['published', 'coming-soon']);

const LEGACY_TECH_SLUGS: Record<string, string> = {
  'typescript-javascript': 'javascript',
  'html-css': 'html-css',
  javascript: 'javascript',
  react: 'react',
  nodejs: 'nodejs',
  python: 'python',
  'sql-postgresql': 'sql',
};

function normalizeTechSlug(slug: string): string {
  const clean = slug.trim().toLowerCase();
  return LEGACY_TECH_SLUGS[clean] ?? clean;
}

function parseProjectFilters(queryString: string): ProjectRouteFilters {
  if (!queryString) return { ...DEFAULT_FILTERS };
  const params = new URLSearchParams(queryString);
  const rawCat = params.get('cat');
  const rawStatus = params.get('status');
  const rawTech = params.get('tech');

  return {
    category: rawCat && VALID_CATEGORIES.has(rawCat as ProjectCategory)
      ? (rawCat as ProjectCategory)
      : 'all',
    status: rawStatus && VALID_STATUSES.has(rawStatus as ProjectStatus)
      ? (rawStatus as ProjectStatus)
      : 'all',
    tech: rawTech ? normalizeTechSlug(rawTech) : null,
  };
}

export function buildProjectsHash(
  filters: Partial<ProjectRouteFilters> = {},
  projectSlug?: string,
): string {
  if (projectSlug) {
    return `#/projetos/${encodeURIComponent(projectSlug)}`;
  }

  const params = new URLSearchParams();
  if (filters.category && filters.category !== 'all') {
    params.set('cat', filters.category);
  }
  if (filters.status && filters.status !== 'all') {
    params.set('status', filters.status);
  }
  if (filters.tech) {
    params.set('tech', filters.tech);
  }

  const qs = params.toString();
  return qs ? `#/projetos?${qs}` : '#/projetos';
}

export function parseHashRoute(hash: string): ParsedRoute {
  const raw = hash.replace(/^#/, '');
  const [rawPath, rawQuery = ''] = raw.split('?');
  const path = rawPath.replace(/\/+$/, '');

  // Legacy routes without leading slash
  if (path === '' || path === '/' || path === 'home' || path === 'resumo') {
    const isLegacyAnchor = path === 'home' || path === 'resumo';
    return {
      route: { page: 'home', filters: { ...DEFAULT_FILTERS } },
      replaceUrl: isLegacyAnchor ? '#/' : undefined,
    };
  }

  if (path === 'sobre') {
    return {
      route: { page: 'about', filters: { ...DEFAULT_FILTERS } },
      replaceUrl: '#/sobre',
    };
  }

  if (path === 'projetos') {
    return {
      route: { page: 'projects', filters: { ...DEFAULT_FILTERS } },
      replaceUrl: '#/projetos',
    };
  }

  if (path === 'linguagens') {
    return {
      route: { page: 'about', filters: { ...DEFAULT_FILTERS } },
      replaceUrl: '#/sobre',
    };
  }

  if (path === 'projetos-html-css') {
    const filters: ProjectRouteFilters = { ...DEFAULT_FILTERS, tech: 'html-css' };
    return {
      route: { page: 'projects', filters },
      replaceUrl: buildProjectsHash(filters),
    };
  }

  if (path.startsWith('tecnologia/') || path.startsWith('/tecnologia/')) {
    const rawSlug = path.replace(/^\/?tecnologia\//, '');
    const tech = normalizeTechSlug(rawSlug);
    const filters: ProjectRouteFilters = { ...DEFAULT_FILTERS, tech };
    return {
      route: { page: 'projects', filters },
      replaceUrl: buildProjectsHash(filters),
    };
  }

  // Canonical routes
  if (path === '/projetos') {
    return {
      route: { page: 'projects', filters: parseProjectFilters(rawQuery) },
    };
  }

  if (path.startsWith('/projetos/')) {
    const slug = decodeURIComponent(path.slice('/projetos/'.length));
    if (slug) {
      return {
        route: {
          page: 'projects',
          projectSlug: slug,
          filters: parseProjectFilters(rawQuery),
        },
      };
    }
    return {
      route: { page: 'projects', filters: { ...DEFAULT_FILTERS } },
      replaceUrl: '#/projetos',
    };
  }

  if (path === '/servicos') {
    return {
      route: { page: 'services', filters: { ...DEFAULT_FILTERS } },
    };
  }

  if (path === '/sobre') {
    return {
      route: { page: 'about', filters: { ...DEFAULT_FILTERS } },
    };
  }

  if (path === '/contato') {
    return {
      route: { page: 'contact', filters: { ...DEFAULT_FILTERS } },
    };
  }

  return {
    route: { page: 'home', filters: { ...DEFAULT_FILTERS } },
    replaceUrl: '#/',
  };
}
