import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { domMax, LazyMotion } from 'motion/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { profile } from '../data/profile';
import { AudienceProvider } from '../features/audience/AudienceProvider';
import { ThemeProvider } from '../features/theme/ThemeProvider';
import { LanguageProvider } from '../i18n/LanguageProvider';
import { buildMailtoHref } from '../lib/mailto';
import { ContactPage } from '../pages/ContactPage';
import { HomePage } from '../pages/HomePage';

function renderWithProviders(ui: JSX.Element) {
  return render(
    <LazyMotion features={domMax}>
      <ThemeProvider>
        <LanguageProvider>
          <AudienceProvider>{ui}</AudienceProvider>
        </LanguageProvider>
      </ThemeProvider>
    </LazyMotion>,
  );
}

describe('Audience switcher, Contact & Navigation', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation(() => ({
        matches: false,
        media: '',
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
  });

  it('alterna o modo de público pelo Header e adapta h1 e CTAs da Home (sem AudienceSwitch no hero)', async () => {
    const user = userEvent.setup();
    const { unmount } = renderWithProviders(
      <HomePage
        onNavigatePage={() => {}}
        onOpenProject={() => {}}
        onSelectCategory={() => {}}
        onFilterTech={() => {}}
      />,
    );

    expect(screen.queryByRole('group', { name: 'Modo de visualização' })).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Desenvolvo aplicações web de ponta a ponta/,
      }),
    ).toBeInTheDocument();
    unmount();

    renderWithProviders(
      <>
        <Header currentPage="home" onNavigatePage={() => {}} onOpenCommand={() => {}} />
        <HomePage
          onNavigatePage={() => {}}
          onOpenProject={() => {}}
          onSelectCategory={() => {}}
          onFilterTech={() => {}}
        />
      </>,
    );

    expect(screen.getAllByText('Baixar currículo (PDF)').length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('button', { name: 'Projetos & freelance' }));

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Sites, sistemas web e automações/,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pedir orçamento' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver serviços' })).toBeInTheDocument();
    expect(localStorage.getItem('audience')).toBe('freelance');
  });

  it('copia e-mail com feedback visual e monta mailto correto no Contato', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    renderWithProviders(<ContactPage />);

    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    const status = screen.getByText('E-mail copiado');
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute('aria-live', 'polite');

    const linkedInLinks = screen.getAllByRole('link', { name: /LinkedIn/i });
    expect(linkedInLinks.length).toBeGreaterThanOrEqual(1);
    expect(linkedInLinks[0]).toHaveAttribute('href', profile.linkedin);

    const whatsappLinks = screen.getAllByRole('link', { name: /WhatsApp/i });
    expect(whatsappLinks.length).toBeGreaterThanOrEqual(1);
    expect(whatsappLinks[0]).toHaveAttribute('href', profile.whatsapp);

    const href = buildMailtoHref({
      name: 'Maria',
      company: 'Studio X',
      topicLabel: 'Site sob medida',
      timeline: '30 dias',
      message: 'Preciso de um portal.',
    });
    expect(href).toContain(`mailto:${profile.email}?subject=`);
    expect(href).toContain(encodeURIComponent('Preciso de um portal.'));
  });

  it('renderiza a logo YC com aria-label acessível e abre o menu mobile no Header', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <Header currentPage="home" onNavigatePage={() => {}} onOpenCommand={() => {}} />,
    );

    const logoLink = screen.getByRole('link', { name: 'Yuri Cardoso — início' });
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveTextContent('YC');
    expect(logoLink.querySelector('.font-logo')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Abrir menu' }));
    expect(screen.getByRole('dialog', { name: 'Navegação principal' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Navegação principal' })).not.toBeInTheDocument();
    });
  });

  it('renderiza o mesmo monograma YC unificado no Header e no Footer', () => {
    renderWithProviders(
      <>
        <Header currentPage="home" onNavigatePage={() => {}} onOpenCommand={() => {}} />
        <Footer onNavigatePage={() => {}} />
      </>,
    );

    const monograms = screen.getAllByTestId('logo-monogram');
    expect(monograms).toHaveLength(2);

    for (const monogram of monograms) {
      expect(monogram).toHaveTextContent('YC');
      expect(monogram.className).toContain('font-logo');
      expect(monogram.className).toContain('bg-brand-700');
      expect(monogram.className).toContain('dark:bg-brand-600');
      expect(monogram.className).toContain('rounded-lg');
      expect(monogram.className).toContain('text-white');
    }
  });
});
