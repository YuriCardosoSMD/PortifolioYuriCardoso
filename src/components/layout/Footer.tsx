import { FileDown } from 'lucide-react';
import { profile } from '../../data/profile';
import { useLanguage } from '../../i18n/languageContext';
import { cn } from '../../lib/cn';
import type { RoutePage } from '../../types';
import { Logo } from '../Logo';
import { SocialLinks } from '../SocialLinks';

interface FooterProps {
  onNavigatePage: (page: RoutePage) => void;
  hideTopBorder?: boolean;
}

export function Footer({ onNavigatePage, hideTopBorder = false }: FooterProps) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className={cn('bg-surface', !hideTopBorder && 'border-t border-line')}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <Logo size="sm" showName />
            <p className="max-w-md text-sm text-muted">{t('availability.status')}</p>
            <p className="text-xs text-muted">{t('footer.tagline')}</p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <SocialLinks />
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <FileDown size={16} aria-hidden="true" />
              <span>{t('resume.download')}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name} · {profile.city} · {t('footer.rights')}
          </p>
          <nav aria-label={t('nav.main')} className="flex flex-wrap gap-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('home');
              }}
              className="hover:text-ink"
            >
              {t('nav.home')}
            </a>
            <a
              href="#/projetos"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('projects');
              }}
              className="hover:text-ink"
            >
              {t('nav.projects')}
            </a>
            <a
              href="#/servicos"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('services');
              }}
              className="hover:text-ink"
            >
              {t('nav.services')}
            </a>
            <a
              href="#/sobre"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('about');
              }}
              className="hover:text-ink"
            >
              {t('nav.about')}
            </a>
            <a
              href="#/contato"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('contact');
              }}
              className="hover:text-ink"
            >
              {t('nav.contact')}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
