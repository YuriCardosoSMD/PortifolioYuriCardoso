import fs from 'node:fs';
import path from 'node:path';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { domMax, LazyMotion } from 'motion/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import type { ProjectRouteFilters } from '../app/router';
import { profile } from '../data/profile';
import { featuredProjects, projects } from '../data/projects';
import { LanguageProvider } from '../i18n/LanguageProvider';
import { ProjectsPage } from '../pages/ProjectsPage';

function ProjectsHarness() {
  const [filters, setFilters] = useState<ProjectRouteFilters>({
    category: 'all',
    status: 'all',
    tech: null,
  });
  const [activeSlug, setActiveSlug] = useState<string | undefined>(undefined);

  return (
    <LazyMotion features={domMax}>
      <LanguageProvider>
        <ProjectsPage
          filters={filters}
          activeProjectSlug={activeSlug}
          onChangeFilters={(next) =>
            setFilters({
              category: next.category ?? 'all',
              status: next.status ?? 'all',
              tech: next.tech ?? null,
            })
          }
          onOpenProject={(slug) => setActiveSlug(slug)}
          onCloseProject={() => setActiveSlug(undefined)}
          onNavigatePage={() => {}}
        />
      </LanguageProvider>
    </LazyMotion>
  );
}

describe('Projects showcase & real public assets', () => {
  it('mantém os 4 projetos conceituais marcados como coming-soon sem links falsos', () => {
    const concepts = projects.filter((p) => p.tier === 'concept');
    expect(concepts.map((p) => p.slug).sort()).toEqual([
      'almoxarifado-saas',
      'curadoria-copilot',
      'pulso-fortaleza',
      'triagem-helpdesk-ia',
    ]);

    for (const concept of concepts) {
      expect(concept.status).toBe('coming-soon');
      expect(concept.featured).not.toBe(true);
      expect(concept.repoUrl).toBeUndefined();
      expect(concept.demoUrl).toBeUndefined();
      expect(concept.liveUrl).toBeUndefined();
    }

    expect(featuredProjects.every((p) => p.status === 'published')).toBe(true);
  });

  it('separa projetos publicados, seção Em construção e reduz laboratório para 5 destaques', async () => {
    const user = userEvent.setup();
    render(<ProjectsHarness />);

    expect(screen.getByRole('heading', { name: 'Projetos publicados' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Em construção' })).toBeInTheDocument();

    // Laboratório mostra 5 principais por padrão e revela todos ao clicar em "Todos"
    expect(screen.getByText('Quiz de Trilhas de Jogos')).toBeInTheDocument();
    expect(screen.queryByText('Conversor de Moedas')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Todos \(11\)/i }));
    expect(screen.getByText('Conversor de Moedas')).toBeInTheDocument();
  });

  it('verifica que todo demoUrl e o currículo existem em public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const resumeFile = path.join(publicDir, profile.resumeUrl.replace(/^\//, ''));
    expect(fs.existsSync(resumeFile)).toBe(true);

    const demoProjects = projects.filter((p) => Boolean(p.demoUrl));
    expect(demoProjects.length).toBe(10);
    for (const proj of demoProjects) {
      const target = path.join(publicDir, proj.demoUrl!.replace(/^\//, ''));
      expect(fs.existsSync(target)).toBe(true);
    }
  });

  it('filtra por categoria e status, abre o drawer e fecha com Escape', async () => {
    const user = userEvent.setup();
    render(<ProjectsHarness />);

    await user.click(screen.getByRole('button', { name: 'IA & Automação' }));
    expect(screen.getByText('Curadoria Copilot')).toBeInTheDocument();
    expect(screen.getByText('Triagem IA para Helpdesk')).toBeInTheDocument();
    expect(screen.queryByText('Sistema de Estoque')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Curadoria Copilot' }));
    expect(screen.getByRole('dialog', { name: 'Curadoria Copilot' })).toBeInTheDocument();
    expect(
      screen.getByText(/Projeto conceitual em fase de especificação/i),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
