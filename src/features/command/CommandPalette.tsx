import { ArrowRight, Check, Copy, FileDown, FolderGit2, Globe, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ModalSheet } from '../../components/ui/ModalSheet';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { useAudience } from '../audience/audienceContext';
import { useTheme } from '../theme/themeContext';
import { useLanguage } from '../../i18n/languageContext';
import { cn } from '../../lib/cn';
import type { RoutePage } from '../../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigatePage: (page: RoutePage) => void;
  onOpenProject: (slug: string) => void;
}

interface CommandItem {
  id: string;
  group: 'pages' | 'projects' | 'actions';
  label: string;
  meta?: string;
  icon: typeof Search;
  onSelect: () => void;
}

function CommandPaletteBody({
  onClose,
  onNavigatePage,
  onOpenProject,
}: Omit<CommandPaletteProps, 'open'>) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { language, setLanguage, t } = useLanguage();
  const { dark, toggleTheme } = useTheme();
  const { toggleAudience } = useAudience();

  const items = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = [
      { id: 'page-home', group: 'pages', label: t('nav.home'), icon: ArrowRight, onSelect: () => onNavigatePage('home') },
      { id: 'page-projects', group: 'pages', label: t('nav.projects'), icon: ArrowRight, onSelect: () => onNavigatePage('projects') },
      { id: 'page-services', group: 'pages', label: t('nav.services'), icon: ArrowRight, onSelect: () => onNavigatePage('services') },
      { id: 'page-about', group: 'pages', label: t('nav.about'), icon: ArrowRight, onSelect: () => onNavigatePage('about') },
      { id: 'page-contact', group: 'pages', label: t('nav.contact'), icon: ArrowRight, onSelect: () => onNavigatePage('contact') },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'projects',
      label: t(project.titleKey),
      meta: project.status === 'coming-soon' ? t('projects.status.comingSoon') : project.year,
      icon: FolderGit2,
      onSelect: () => onOpenProject(project.slug),
    }));

    const actions: CommandItem[] = [
      {
        id: 'action-theme',
        group: 'actions',
        label: t('command.action.toggleTheme'),
        icon: dark ? Sun : Moon,
        onSelect: () => toggleTheme(),
      },
      {
        id: 'action-lang',
        group: 'actions',
        label: t('command.action.toggleLang'),
        icon: Globe,
        onSelect: () => setLanguage(language === 'pt-BR' ? 'en-US' : 'pt-BR'),
      },
      {
        id: 'action-audience',
        group: 'actions',
        label: t('command.action.toggleAudience'),
        icon: Sparkles,
        onSelect: () => toggleAudience(),
      },
      {
        id: 'action-copy-email',
        group: 'actions',
        label: copiedEmail ? t('social.copied') : t('command.action.copyEmail'),
        icon: copiedEmail ? Check : Copy,
        onSelect: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopiedEmail(true);
        },
      },
      {
        id: 'action-cv',
        group: 'actions',
        label: t('command.action.downloadCv'),
        icon: FileDown,
        onSelect: () => {
          const link = document.createElement('a');
          link.href = profile.resumeUrl;
          link.download = '';
          link.click();
        },
      },
    ];

    return [...pages, ...projectItems, ...actions];
  }, [copiedEmail, dark, language, onNavigatePage, onOpenProject, setLanguage, t, toggleAudience, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q)),
    );
  }, [items, query]);

  const boundedActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const executeItem = (item: CommandItem) => {
    item.onSelect();
    if (item.id !== 'action-copy-email') {
      onClose();
    }
  };

  return (
    <>
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIndex((prev) =>
                filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
              );
            } else if (e.key === 'Enter' && filtered[boundedActiveIndex]) {
              e.preventDefault();
              executeItem(filtered[boundedActiveIndex]);
            }
          }}
          placeholder={t('command.placeholder')}
          aria-label={t('command.placeholder')}
          className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label={t('command.close')}
          className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-muted">{t('command.empty')}</p>
        ) : (
          <ul role="listbox" aria-label={t('command.trigger')} className="space-y-0.5">
            {filtered.map((item, index) => {
              const Icon = item.icon;
              const isActive = index === boundedActiveIndex;
              return (
                <li key={item.id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => executeItem(item)}
                    className={cn(
                      'flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors',
                      isActive ? 'bg-accent-soft text-accent' : 'text-ink hover:bg-surface',
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={15} className="shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.meta && (
                      <span className="text-xs text-muted">{item.meta}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

export function CommandPalette({
  open,
  onClose,
  onNavigatePage,
  onOpenProject,
}: CommandPaletteProps) {
  const { t } = useLanguage();

  return (
    <ModalSheet open={open} onClose={onClose} ariaLabel={t('command.trigger')} variant="dialog">
      {open && (
        <CommandPaletteBody
          onClose={onClose}
          onNavigatePage={onNavigatePage}
          onOpenProject={onOpenProject}
        />
      )}
    </ModalSheet>
  );
}
