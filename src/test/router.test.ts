import { describe, expect, it } from 'vitest';
import { buildProjectsHash, parseHashRoute } from '../app/router';

describe('hash router', () => {
  it('resolve rotas canônicas principais', () => {
    expect(parseHashRoute('').route.page).toBe('home');
    expect(parseHashRoute('#/').route.page).toBe('home');
    expect(parseHashRoute('#/projetos').route.page).toBe('projects');
    expect(parseHashRoute('#/servicos').route.page).toBe('services');
    expect(parseHashRoute('#/sobre').route.page).toBe('about');
    expect(parseHashRoute('#/contato').route.page).toBe('contact');
  });

  it('faz parse de filtros e deep link de projeto em #/projetos', () => {
    const filtered = parseHashRoute('#/projetos?cat=ai-automation&status=coming-soon&tech=python');
    expect(filtered.route.page).toBe('projects');
    expect(filtered.route.filters).toEqual({
      category: 'ai-automation',
      status: 'coming-soon',
      tech: 'python',
    });

    const detail = parseHashRoute('#/projetos/sistema-de-estoque');
    expect(detail.route.page).toBe('projects');
    expect(detail.route.projectSlug).toBe('sistema-de-estoque');
  });

  it('redireciona rotas legadas para a nova arquitetura sem 404', () => {
    expect(parseHashRoute('#home')).toEqual({
      route: { page: 'home', filters: { category: 'all', status: 'all', tech: null } },
      replaceUrl: '#/',
    });
    expect(parseHashRoute('#sobre')).toEqual({
      route: { page: 'about', filters: { category: 'all', status: 'all', tech: null } },
      replaceUrl: '#/sobre',
    });
    expect(parseHashRoute('#projetos')).toEqual({
      route: { page: 'projects', filters: { category: 'all', status: 'all', tech: null } },
      replaceUrl: '#/projetos',
    });
    expect(parseHashRoute('#projetos-html-css').replaceUrl).toBe('#/projetos?tech=html-css');
    expect(parseHashRoute('#tecnologia/typescript-javascript').replaceUrl).toBe(
      '#/projetos?tech=javascript',
    );
    expect(parseHashRoute('#/tecnologia/react').replaceUrl).toBe('#/projetos?tech=react');
  });

  it('constrói hash de projetos corretamente', () => {
    expect(buildProjectsHash({ category: 'data', status: 'coming-soon' })).toBe(
      '#/projetos?cat=data&status=coming-soon',
    );
    expect(buildProjectsHash({}, 'curadoria-copilot')).toBe('#/projetos/curadoria-copilot');
  });
});
