import { ArrowRight, Briefcase, Check, Clock, FileDown, GraduationCap, Layers } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { HeroPhoto } from '../components/HeroPhoto';
import { LivingSchematic } from '../components/LivingSchematic';
import { SocialLinks } from '../components/SocialLinks';
import { StackSection } from '../components/StackSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { Button } from '../components/ui/Button';
import { education } from '../data/education';
import { experiences } from '../data/experiences';
import { profile } from '../data/profile';
import { featuredProjects } from '../data/projects';
import { processSteps, serviceOffers } from '../data/services';
import { useAudience } from '../features/audience/audienceContext';
import { ProjectCard } from '../features/projects/ProjectCard';
import { useLanguage } from '../i18n/languageContext';
import type { ProjectCategory, RoutePage } from '../types';

interface HomePageProps {
  onNavigatePage: (page: RoutePage) => void;
  onOpenProject: (slug: string) => void;
  onSelectCategory: (category: ProjectCategory) => void;
  onFilterTech: (techSlug: string) => void;
}

export function HomePage({
  onNavigatePage,
  onOpenProject,
  onSelectCategory,
  onFilterTech,
}: HomePageProps) {
  const { audience } = useAudience();
  const { t } = useLanguage();

  const leadProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1, 3);
  const showHeroPhoto =
    profile.heroVisual === 'photo' && Boolean(profile.photoUrl.trim());

  const FeaturedProjectsBlock = (
    <section
      aria-labelledby="home-featured-heading"
      className="bg-canvas py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 id="home-featured-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t('home.featured.title')}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t('home.featured.subtitle')}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => onNavigatePage('projects')}
          className="w-fit shrink-0"
        >
          <span>{t('home.featured.all')}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </div>

      {/* Asymmetric 12-col layout: 7 cols lead + 5 cols stacked secondary (equal row height) */}
      <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-stretch">
        {leadProject && (
          <ProjectCard
            project={leadProject}
            onOpen={onOpenProject}
            className="h-full lg:col-span-7 lg:p-6"
          />
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2">
          {secondaryProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={onOpenProject}
              compact
              visualClassName="lg:aspect-[2.35/1]"
              className="h-full"
            />
          ))}
        </div>
      </div>
      </div>
    </section>
  );

  const StackBlock = (
    <section aria-labelledby="home-stack-heading" className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="home-stack-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t('home.stack.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t('home.stack.subtitle')}
          </p>
        </div>
        <div className="mt-8">
          <StackSection onFilterTech={onFilterTech} />
        </div>
      </div>
    </section>
  );

  const TrajectoryBlock = (
    <section aria-labelledby="home-trajectory-heading" className="bg-canvas py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 id="home-trajectory-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {t('home.trajectory.title')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t('home.trajectory.subtitle')}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => onNavigatePage('about')}
            className="w-fit shrink-0"
          >
            <span>{t('home.trajectory.more')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <Briefcase size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.work')}</span>
            </div>
            <ul className="mt-4 space-y-4">
              {experiences.slice(0, 2).map((exp) => (
                <li key={exp.key} className="border-l-2 border-line-strong pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">
                      {t(`experience.${exp.key}.role`)}
                    </h3>
                    <span className="text-xs text-muted">
                      {t(`experience.${exp.key}.period`)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-muted">{exp.company}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <GraduationCap size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.education')}</span>
            </div>
            <ul className="mt-4 space-y-4">
              {education.map((edu) => (
                <li key={edu.key} className="border-l-2 border-line-strong pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">
                      {t(`education.${edu.key}.course`)}
                    </h3>
                    <span className="text-xs text-muted">
                      {t(`education.${edu.key}.period`)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-muted">{edu.institution}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );

  const ServicesBlock = (
    <section aria-labelledby="home-services-heading" className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 id="home-services-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {t('home.services.title')}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t('home.services.subtitle')}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => onNavigatePage('services')}
          className="w-fit shrink-0"
        >
          <span>{t('home.services.all')}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {serviceOffers.map((offer) => (
          <div
            key={offer.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-raised p-6"
          >
            <div>
              <Layers size={18} className="text-muted" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-bold text-ink">
                {t(offer.titleKey)}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-muted">
                  <Clock size={11} className="text-muted" aria-hidden="true" />
                  <span>{t(offer.timelineKey)}</span>
                </span>
                {offer.startingPrice?.trim() && (
                  <span className="inline-flex items-center rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink">
                    {t('services.startingFromLabel')} {offer.startingPrice}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(offer.forKey)}</p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-ink">
                {offer.deliverablesKeys.map((delKey) => (
                  <li key={delKey} className="flex items-start gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                    <span className="leading-relaxed">{t(delKey)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* 4-step workflow */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border border-line bg-canvas p-5"
          >
            <span className="font-display text-xs font-bold text-muted">{step.number}</span>
            <h3 className="mt-2 font-display text-base font-bold text-ink">
              {t(step.titleKey)}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{t(step.descKey)}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );

  const ContactCtaBlock = (
    <section
      aria-labelledby="home-contact-heading"
      className="bg-brand-900 py-24 dark:bg-brand-950"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2
            id="home-contact-heading"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t('home.contact.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-brand-100 sm:text-base">
            {t(`home.contact.subtitle.${audience}` as const)}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigatePage('contact')}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-brand-900 shadow-xs transition-colors duration-150 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{t('home.contact.cta')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-brand-300/40 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FileDown size={15} aria-hidden="true" />
            <span>{t('resume.download')}</span>
          </a>
        </div>
      </div>
    </section>
  );

  return (
    <main id="main-content" tabIndex={-1}>
      {/* Hero section — single orchestrated entrance + masked background grid */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <div className="flex items-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="status-dot-pulse absolute inset-0 rounded-full bg-[#22c55e] opacity-0 dark:bg-[#4ade80]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e] dark:bg-[#4ade80]" />
            </span>
            <span>{t('availability.status')}</span>
          </div>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-base font-semibold text-muted sm:text-lg">
              {profile.name}
            </p>

            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={audience}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  {t(`hero.headline.${audience}` as const)}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  {t(`hero.sub.${audience}` as const)}
                </p>
              </m.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap gap-3">
              {audience === 'companies' ? (
                <>
                  <Button onClick={() => onNavigatePage('projects')}>
                    <span>{t('hero.cta.primary.companies')}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                  <Button href={profile.resumeUrl} download variant="outline">
                    <FileDown size={15} aria-hidden="true" />
                    <span>{t('hero.cta.secondary.companies')}</span>
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => onNavigatePage('contact')}>
                    <span>{t('hero.cta.primary.freelance')}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                  <Button variant="outline" onClick={() => onNavigatePage('services')}>
                    <span>{t('hero.cta.secondary.freelance')}</span>
                  </Button>
                </>
              )}
            </div>

            <SocialLinks className="mt-8" />
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            {showHeroPhoto ? (
              <HeroPhoto />
            ) : (
              <LivingSchematic
                onSelectCategory={onSelectCategory}
                onNavigatePage={onNavigatePage}
              />
            )}
          </m.div>
        </div>
        </div>
      </section>

      <div>
        {audience === 'companies' ? (
          <>
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {FeaturedProjectsBlock}
            </m.div>
            {StackBlock}
            {TrajectoryBlock}
            <TestimonialsSection />
            {ContactCtaBlock}
          </>
        ) : (
          <>
            <m.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {ServicesBlock}
            </m.div>
            {FeaturedProjectsBlock}
            <TestimonialsSection />
            {ContactCtaBlock}
          </>
        )}
      </div>
    </main>
  );
}
