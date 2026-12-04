# Portfólio — Yuri Cardoso

Portfólio pessoal bilíngue (**pt-BR** / **en-US**) com suporte a temas claro e escuro, seletor de público (**Empresas** / **Freelance**), paleta de comandos (`Ctrl+K`) e estudos de caso organizados por categoria e tecnologia.

🔗 **Acesse online:** [https://yuricardososmd.github.io](https://yuricardososmd.github.io)

---

## Stack utilizada

- **React 18** + **TypeScript**
- **Vite 6** (build e servidor de desenvolvimento)
- **Tailwind CSS v4** (`@tailwindcss/vite` + design tokens em `@theme`)
- **Motion** (animações com respeito a `prefers-reduced-motion`)
- **lucide-react** (ícones)
- **ESLint** (flat config com `typescript-eslint`, `react-hooks` e `react-refresh`)
- **Vitest + Testing Library** (testes unitários e de componentes)
- **GitHub Pages + GitHub Actions** (CI/CD com lint, typecheck, testes e deploy)

---

## Estrutura de pastas

```text
├── .github/workflows/
│   └── static.yml               # Pipeline de build e deploy no GitHub Pages
├── licenses/
│   ├── IBMPlexMono-OFL.txt      # Licença SIL OFL 1.1 (IBM Plex Mono)
│   ├── IBMPlexSans-OFL.txt      # Licença SIL OFL 1.1 (IBM Plex Sans)
│   ├── RussoOne-OFL.txt         # Licença SIL OFL 1.1 (Russo One — monograma YC)
│   └── SpaceGrotesk-OFL.txt     # Licença SIL OFL 1.1 (Space Grotesk — títulos)
├── public/
│   ├── assets/                  # Foto de perfil
│   ├── demos/                   # Demos estáticas independentes (HTML/CSS/JS)
│   ├── curriculo-yuri-cardoso.pdf
│   ├── favicon.svg              # Favicon com paths convertidos da fonte Russo One
│   ├── icon-192.png / icon-512.png
│   ├── manifest.webmanifest
│   ├── og-image.svg / og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── router.ts            # Roteamento por hash, filtros na URL e redirects legados
│   │   └── useRoute.ts
│   ├── assets/                  # Imagens importadas pelos componentes (com hash no build)
│   ├── components/
│   │   ├── layout/              # Header (monograma YC) e Footer
│   │   ├── ui/                  # Badge, Button e ModalSheet
│   │   ├── ErrorBoundary.tsx
│   │   ├── LivingSchematic.tsx
│   │   ├── Logo.tsx             # Monograma YC + nome unificado (Header e Footer)
│   │   ├── SocialLinks.tsx
│   │   └── StackSection.tsx
│   ├── data/                    # Dados estruturados (profile, projects, services, stack, etc.)
│   ├── features/
│   │   ├── audience/            # Seletor de público (empresas / freelance)
│   │   ├── command/             # Paleta de comandos (Ctrl+K)
│   │   ├── projects/            # ProjectCard, ProjectDrawer e previews visuais
│   │   └── theme/               # ThemeProvider e ThemeToggle (claro / escuro)
│   ├── hooks/                   # useDocumentMeta
│   ├── i18n/                    # Dicionários pt-BR e en-US + LanguageProvider
│   ├── lib/                     # Utilitários (cn, mailto)
│   ├── pages/                   # HomePage, ProjectsPage, ServicesPage, AboutPage, ContactPage
│   ├── test/                    # Suíte de testes Vitest + Testing Library
│   ├── types/                   # Interfaces e tipos compartilhados
│   ├── App.tsx
│   ├── index.css                # Tokens @theme (paleta roxa e --font-logo)
│   └── main.tsx
├── .editorconfig
├── .gitattributes
└── index.html
```

---

## Como rodar localmente

Pré-requisito: **Node.js 20+** e **npm**.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Scripts disponíveis:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local do Vite com HMR |
| `npm run build` | Compila TypeScript e gera o bundle de produção em `dist/` |
| `npm run preview` | Serve localmente o conteúdo gerado em `dist/` |
| `npm run lint` | Executa análise estática com ESLint |
| `npm run typecheck` | Verifica tipos TypeScript sem emitir arquivos (`tsc --noEmit`) |
| `npm test` | Executa a suíte de testes automatizados com Vitest |
| `npm run test:watch` | Executa os testes em modo watch durante o desenvolvimento |

---

## Como adicionar conteúdo

Todo texto visível na interface é tipado com `TranslationKey`, e a paridade entre português e inglês é validada em tempo de compilação (`en-US.ts` usa `satisfies Record<keyof typeof ptBR, string>`).

### Adicionar um projeto, estudo de caso ou demo

1. Se houver captura de tela, salve em `src/assets/` e importe no topo de `src/data/projects.ts` (ou coloque uma demo estática em `public/demos/<pasta>/` e use `demoUrl('<pasta>')`).
2. Adicione as chaves de tradução (`title`, `summary`, `problem`, `role`, `arch`, `h1..h3`, `alt` e eventuais `tag.*`) em `src/i18n/pt-BR.ts` e `src/i18n/en-US.ts`.
3. Adicione o item no array `projects` em `src/data/projects.ts` definindo:
   - `tier`: `'case-study'` (estudo de caso), `'concept'` (projeto em construção) ou `'lab'` (demo de laboratório).
   - `status`: `'published'` ou `'coming-soon'`.
   - `categories` (`'web-fullstack' | 'data' | 'ai-automation' | 'interactive'`) e `techSlugs`.
4. Rotas por hash e filtros na URL (`#/projetos?cat=...&tech=...`) são tratados automaticamente por `src/app/router.ts`.

### Atualizar dados pessoais, serviços, experiências ou certificações

- **Dados de contato e redes sociais:** `src/data/profile.ts`
- **Serviços e prazos (modo freelance):** `src/data/services.ts`
- **Stack técnica:** `src/data/stack.ts`
- **Experiências profissionais:** `src/data/experiences.ts` + textos em `src/i18n/`
- **Formação acadêmica:** `src/data/education.ts` + textos em `src/i18n/`
- **Certificados e eventos:** `src/data/certificates.ts` e `src/data/events.ts` + textos em `src/i18n/`
- **Currículo em PDF:** substitua `public/curriculo-yuri-cardoso.pdf` mantendo o mesmo nome de arquivo.

---

## Como funciona o deploy

O deploy é automatizado via **GitHub Actions** no arquivo `.github/workflows/static.yml`:

1. Em `pull_request` ou `push` para `main` (e execuções manuais via `workflow_dispatch`), o job `verify` configura Node.js 22 no Ubuntu, executa `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`.
2. Em `push` na branch `main` (ou `workflow_dispatch`), o artefato `./dist` é enviado e publicado pelo job `deploy` no **GitHub Pages** (`https://yuricardososmd.github.io`).

---

## Licenças de fontes

Todas as fontes utilizadas são hospedadas localmente (`@fontsource`) sob a **SIL Open Font License 1.1**:

- **Space Grotesk** (Florian Karsten) — títulos (`--font-display`) · `licenses/SpaceGrotesk-OFL.txt`
- **IBM Plex Sans** (IBM Corp.) — texto corrido (`--font-sans`) · `licenses/IBMPlexSans-OFL.txt`
- **IBM Plex Mono** (IBM Corp.) — códigos e tags técnicas (`--font-mono`) · `licenses/IBMPlexMono-OFL.txt`
- **Russo One** (Jovanny Lemonad) — exclusivamente no monograma **YC** (`--font-logo`) · `licenses/RussoOne-OFL.txt`
