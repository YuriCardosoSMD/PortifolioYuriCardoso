import { FileDown, Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../../data/profile';
import { AudienceSwitch } from '../../features/audience/AudienceSwitch';
import { useAudience } from '../../features/audience/audienceContext';
import { ThemeToggle } from '../../features/theme/ThemeToggle';
import { LanguageSwitch } from '../../i18n/LanguageSwitch';
import { useLanguage } from '../../i18n/languageContext';
import { cn } from '../../lib/cn';
import type { RoutePage } from '../../types';
import { Logo } from '../Logo';
import { Button } from '../ui/Button';
import { ModalSheet } from '../ui/ModalSheet';

interface HeaderProps {
  currentPage: RoutePage;
  onNavigatePage: (page: RoutePage) => void;
  onOpenCommand: () => void;
}

const navItems: { page: RoutePage; href: string; labelKey: 'nav.home' | 'nav.projects' | 'nav.services' | 'nav.about' | 'nav.contact' }[] = [
  { page: 'home', href: '#/', labelKey: 'nav.home' },
  { page: 'projects', href: '#/projetos', labelKey: 'nav.projects' },
  { page: 'services', href: '#/servicos', labelKey: 'nav.services' },
  { page: 'about', href: '#/sobre', labelKey: 'nav.about' },
  { page: 'contact', href: '#/contato', labelKey: 'nav.contact' },
];

export function Header({ currentPage, onNavigatePage, onOpenCommand }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { audience } = useAudience();

  const emphasizedPages: Record<string, RoutePage[]> = {
    companies: ['projects', 'about'],
    freelance: ['services', 'contact'],
  };

  const handleNavClick = (page: RoutePage) => {
    setMobileMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        {t('skip.content')}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Yuri Cardoso — início"
          className="inline-flex min-h-[44px] items-center rounded-lg pr-2 text-ink transition-opacity hover:opacity-80"
        >
          <Logo size="md" showName nameClassName="hidden sm:inline" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label={t('nav.main')} className="hidden items-center gap-1 md:flex">
          {navItems.map(({ page, href, labelKey }) => {
            const active = currentPage === page;
            const emphasized = emphasizedPages[audience]?.includes(page);
            return (
              <a
                key={page}
                href={href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(page);
                }}
                className={cn(
                  'inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm transition-colors',
                  active
                    ? 'bg-accent-soft font-semibold text-accent'
                    : emphasized
                      ? 'font-medium text-ink hover:bg-surface'
                      : 'text-muted hover:bg-surface hover:text-ink',
                )}
              >
                {t(labelKey)}
              </a>
            );
          })}
        </nav>

        {/* Global controls */}
        <div className="flex items-center gap-2">
          <AudienceSwitch compact idSuffix="desktop-nav" className="hidden md:inline-flex" />

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label={t('command.trigger')}
            className="hidden min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:bg-raised hover:text-ink lg:inline-flex"
          >
            <Search size={14} aria-hidden="true" />
            <span className="hidden xl:inline">{t('command.trigger')}</span>
            <kbd className="rounded border border-line bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-muted">
              {t('command.shortcut')}
            </kbd>
          </button>

          <LanguageSwitch />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-raised md:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile bottom-sheet navigation */}
      <ModalSheet
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        ariaLabel={t('nav.main')}
        variant="bottom-sheet"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <Logo size="sm" showName />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={t('nav.closeMenu')}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t('nav.main')} className="mt-4 grid gap-1.5">
          {navItems.map(({ page, href, labelKey }) => {
            const active = currentPage === page;
            return (
              <a
                key={page}
                href={href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(page);
                }}
                className={cn(
                  'flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors',
                  active
                    ? 'bg-accent-soft text-accent'
                    : 'bg-surface text-ink hover:bg-canvas',
                )}
              >
                <span>{t(labelKey)}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-5 space-y-4 border-t border-line pt-5">
          <div>
            <p className="mb-2 text-xs font-medium text-muted">{t('audience.label')}</p>
            <AudienceSwitch idSuffix="mobile-nav" className="w-full justify-between" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <LanguageSwitch />
              <ThemeToggle showLabel />
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommand();
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink"
            >
              <Search size={15} aria-hidden="true" />
              <span>{t('command.trigger')}</span>
            </button>
          </div>

          <Button href={profile.resumeUrl} download variant="outline" className="w-full">
            <FileDown size={16} aria-hidden="true" />
            <span>{t('resume.download')}</span>
          </Button>
        </div>
      </ModalSheet>
    </header>
  );
}
