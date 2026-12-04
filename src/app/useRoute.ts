import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildProjectsHash,
  parseHashRoute,
  type ParsedRoute,
  type ProjectRouteFilters,
} from './router';
import type { RoutePage } from '../types';

export function useRoute() {
  const [parsed, setParsed] = useState<ParsedRoute>(() =>
    parseHashRoute(window.location.hash),
  );
  const { route, replaceUrl } = parsed;
  const previousPageRef = useRef<RoutePage>(route.page);

  useEffect(() => {
    if (replaceUrl && window.location.hash !== replaceUrl) {
      window.history.replaceState(null, '', replaceUrl);
    }
  }, [replaceUrl]);

  useEffect(() => {
    const onHashChange = () => {
      setParsed(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const prev = previousPageRef.current;
    previousPageRef.current = route.page;
    if (prev !== route.page && !route.projectSlug) {
      window.scrollTo({ top: 0 });
    }
  }, [route.page, route.projectSlug]);

  const navigate = useCallback((hash: string) => {
    const target = hash.startsWith('#') ? hash : `#${hash}`;
    if (window.location.hash === target) {
      if (!target.startsWith('#/projetos/')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.location.hash = target;
  }, []);

  const navigatePage = useCallback(
    (page: RoutePage) => {
      const map: Record<RoutePage, string> = {
        home: '#/',
        projects: '#/projetos',
        services: '#/servicos',
        about: '#/sobre',
        contact: '#/contato',
      };
      navigate(map[page]);
    },
    [navigate],
  );

  const openProject = useCallback(
    (slug: string) => {
      navigate(buildProjectsHash({}, slug));
    },
    [navigate],
  );

  const setProjectFilters = useCallback(
    (filters: Partial<ProjectRouteFilters>) => {
      navigate(buildProjectsHash(filters));
    },
    [navigate],
  );

  return {
    page: route.page,
    projectSlug: route.projectSlug,
    filters: route.filters,
    navigate,
    navigatePage,
    openProject,
    setProjectFilters,
  };
}
