import { lazy, Suspense, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { buildProjectsHash } from './app/router';
import { useRoute } from './app/useRoute';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AudienceProvider } from './features/audience/AudienceProvider';
import { ThemeProvider } from './features/theme/ThemeProvider';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { LanguageProvider } from './i18n/LanguageProvider';
import { useLanguage } from './i18n/languageContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';

const CommandPalette = lazy(() =>
  import('./features/command/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);

function PortfolioShell() {
  const {
    page,
    projectSlug,
    filters,
    navigate,
    navigatePage,
    openProject,
    setProjectFilters,
  } = useRoute();
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandMounted, setCommandMounted] = useState(false);

  useDocumentMeta(page, projectSlug);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandMounted(true);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenCommand = () => {
    setCommandMounted(true);
    setCommandOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header
        currentPage={page}
        onNavigatePage={navigatePage}
        onOpenCommand={handleOpenCommand}
      />

      <div className="flex-1">
        {page === 'home' && (
          <HomePage
            onNavigatePage={navigatePage}
            onOpenProject={openProject}
            onSelectCategory={(category) => navigate(buildProjectsHash({ category }))}
            onFilterTech={(tech) => navigate(buildProjectsHash({ tech }))}
          />
        )}
        {page === 'projects' && (
          <ProjectsPage
            filters={filters}
            activeProjectSlug={projectSlug}
            onChangeFilters={setProjectFilters}
            onOpenProject={openProject}
            onCloseProject={() => navigate(buildProjectsHash(filters))}
            onNavigatePage={navigatePage}
          />
        )}
        {page === 'services' && (
          <ServicesPage onNavigatePage={navigatePage} onOpenProject={openProject} />
        )}
        {page === 'about' && (
          <AboutPage onFilterTech={(tech) => navigate(buildProjectsHash({ tech }))} />
        )}
        {page === 'contact' && <ContactPage />}
      </div>

      <Footer onNavigatePage={navigatePage} hideTopBorder={page === 'home'} />

      {commandMounted && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onNavigatePage={navigatePage}
            onOpenProject={openProject}
          />
        </Suspense>
      )}
    </div>
  );
}

function AppWithErrorBoundary() {
  const { t } = useLanguage();

  return (
    <ErrorBoundary
      title={t('error.title')}
      description={t('error.description')}
      reloadLabel={t('error.reload')}
    >
      <PortfolioShell />
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ThemeProvider>
          <LanguageProvider>
            <AudienceProvider>
              <AppWithErrorBoundary />
            </AudienceProvider>
          </LanguageProvider>
        </ThemeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
