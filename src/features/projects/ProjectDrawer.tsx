import { ArrowRight, Code2, ExternalLink, Info, Target, X } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ModalSheet } from '../../components/ui/ModalSheet';
import { useLanguage } from '../../i18n/languageContext';
import type { Project, RoutePage } from '../../types';
import { ProjectVisual } from './previews/ProjectVisual';

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
  onFilterByTech: (techSlug: string) => void;
  onNavigatePage: (page: RoutePage) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onFilterByTech,
  onNavigatePage,
}: ProjectDrawerProps) {
  const { t } = useLanguage();
  const isComingSoon = project?.status === 'coming-soon';

  return (
    <ModalSheet
      open={Boolean(project)}
      onClose={onClose}
      ariaLabel={project ? t(project.titleKey) : t('projects.action.details')}
      variant="drawer"
    >
      {project && (
        <div className="flex h-full flex-col">
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-raised/95 px-6 py-5 backdrop-blur-sm">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={isComingSoon ? 'coming-soon' : 'published'}>
                  {isComingSoon ? t('projects.status.comingSoon') : t('projects.status.published')}
                </Badge>
                <span className="text-xs text-muted">{project.year}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                {t(project.titleKey)}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('projects.drawer.close')}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-canvas"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 space-y-6 px-6 py-6">
            <ProjectVisual project={project} />

            {isComingSoon && (
              <div className="flex items-start gap-3 rounded-xl border border-dashed border-signal-ink/40 bg-signal-soft p-4 text-sm text-ink">
                <Info size={18} className="mt-0.5 shrink-0 text-signal-ink" aria-hidden="true" />
                <p className="leading-relaxed">{t('projects.drawer.comingSoonNotice')}</p>
              </div>
            )}

            <section>
              <h3 className="text-sm font-semibold text-ink">
                {isComingSoon ? t('projects.drawer.proposal') : t('projects.drawer.problem')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {t(project.problemKey)}
              </p>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-ink">{t('projects.drawer.role')}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(project.roleKey)}</p>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-ink">
                {t('projects.drawer.architecture')}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {t(project.architectureNoteKey)}
              </p>

              {/* Architecture node flow */}
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface p-3">
                {project.architectureNodes.map((node, index) => (
                  <div key={node} className="flex items-center gap-2">
                    <span className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink">
                      {node}
                    </span>
                    {index < project.architectureNodes.length - 1 && (
                      <ArrowRight size={13} className="text-muted" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-ink">
                {t('projects.drawer.highlights')}
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-muted">
                {project.highlightsKeys.map((key) => (
                  <li key={key} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{t(key)}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.resultsKeys && project.resultsKeys.length > 0 && (
              <section className="rounded-xl border border-line bg-surface p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Target size={15} className="text-muted" aria-hidden="true" />
                  <span>{t('projects.drawer.results')}</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-muted">
                  {project.resultsKeys.map((key) => (
                    <li key={key} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h3 className="text-sm font-semibold text-ink">{t('projects.drawer.stack')}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.techSlugs.map((techSlug) => (
                  <button
                    key={techSlug}
                    type="button"
                    onClick={() => {
                      onFilterByTech(techSlug);
                    }}
                    className="inline-flex min-h-[36px] cursor-pointer items-center rounded-full border border-line bg-surface px-3 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    #{techSlug}
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-line bg-raised/95 px-6 py-4 backdrop-blur-sm">
            {project.demoUrl && (
              <Button href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} aria-hidden="true" />
                <span>{t('projects.action.demo')}</span>
              </Button>
            )}
            {project.liveUrl && !project.demoUrl && (
              <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} aria-hidden="true" />
                <span>{t('projects.action.demo')}</span>
              </Button>
            )}
            {project.repoUrl && (
              <Button
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                <Code2 size={15} aria-hidden="true" />
                <span>{t('projects.action.code')}</span>
              </Button>
            )}
            {isComingSoon && (
              <Button
                onClick={() => {
                  onClose();
                  onNavigatePage('contact');
                }}
              >
                <span>{t('projects.drawer.discussIdea')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      )}
    </ModalSheet>
  );
}
