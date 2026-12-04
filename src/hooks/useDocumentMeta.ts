import { useEffect } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { useLanguage } from '../i18n/languageContext';
import type { RoutePage } from '../types';

export function useDocumentMeta(page: RoutePage, projectSlug?: string) {
  const { language, t } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    const activeProject = projectSlug
      ? projects.find((project) => project.slug === projectSlug)
      : undefined;

    const pageTitles: Record<RoutePage, string> = {
      home: `${profile.name} | ${t('meta.portfolio')}`,
      projects: `${t('projects.page.title')} | ${profile.name}`,
      services: `${t('services.page.title')} | ${profile.name}`,
      about: `${t('about.page.title')} | ${profile.name}`,
      contact: `${t('contact.page.title')} | ${profile.name}`,
    };

    const title = activeProject
      ? `${t(activeProject.titleKey)} | ${profile.name}`
      : pageTitles[page];

    const pageDescriptions: Record<RoutePage, string> = {
      home: t('meta.homeDescription'),
      projects: t('projects.page.subtitle'),
      services: t('services.page.subtitle'),
      about: t('about.page.subtitle'),
      contact: t('contact.page.subtitle'),
    };

    const description = activeProject
      ? t(activeProject.summaryKey)
      : pageDescriptions[page];

    const routePaths: Record<RoutePage, string> = {
      home: '',
      projects: '#/projetos',
      services: '#/servicos',
      about: '#/sobre',
      contact: '#/contato',
    };

    const routeUrl = activeProject
      ? `https://yuricardososmd.github.io/#/projetos/${activeProject.slug}`
      : `https://yuricardososmd.github.io/${routePaths[page]}`;

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', routeUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', language === 'en-US' ? 'en_US' : 'pt_BR');
    document.querySelector('meta[name="twitter:url"]')?.setAttribute('content', routeUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);
  }, [language, page, projectSlug, t]);
}
