# ARCKHÉ Academia

<div align="center">
  <img src="capa/logo.svg" alt="Arckhé AI" height="48" />
  <p><strong>Arckhé AI</strong></p>
</div>


Plataforma educacional completa para o ensino fundamental (6Â° ao 9Â° ano), baseada na BNCC, com conteudo interativo, gamificacao e acompanhamento de progresso.

**URL de producao:** https://ARCKHÉacademia.vercel.app

---

## Visao Geral

O ARCKHÉ Academia e uma plataforma de aprendizado online que oferece:

- **Curriculo BNCC completo** do 6Â° ao 9Â° ano (Matematica, Ciencias, Historia, Geografia, Portugues, Ingles)
- **Cursos extracurriculares** importados do ARCKHÉ Club (Empreendedorismo, IA, Design, Proposito de Vida)
- **Conteudo rico** com artigos HTML ilustrados com SVG, exercicios e quizzes
- **Gamificacao** com badges, ranking, XP e conquistas
- **Painel do professor** para gerenciar turmas, atribuir tarefas e ver relatorios
- **Painel administrativo** para gerenciar materias, cursos e conteudo
- **Tutor IA** com integracao Anthropic Claude para tirar duvidas
- **PWA** com suporte offline e notificacoes push

---

## Stack Tecnologica

| Camada | Tecnologia |
|--------|-----------|
| **Framework** | Next.js 15 (App Router, Server Components, Server Actions) |
| **Linguagem** | TypeScript 5.9 |
| **Estilizacao** | Tailwind CSS 4 + Radix UI + shadcn/ui (27 componentes) |
| **Banco de Dados** | Supabase (PostgreSQL + Auth + RLS + Storage) |
| **Autenticacao** | Supabase Auth (email/senha, OAuth) |
| **IA** | Anthropic Claude API (tutor inteligente) |
| **Animacoes** | Framer Motion + Lottie |
| **Formularios** | React Hook Form + Zod |
| **Estado** | Zustand + React Query |
| **Matematica** | KaTeX + MathLive |
| **Testes** | Vitest + Testing Library + Playwright (E2E) |
| **Deploy** | Vercel (auto-deploy do branch main) |

---

## Estrutura do Projeto

```
src/
â”œâ”€â”€ app/
â”‚   â”œâ”€â”€ (auth)/              # Login, registro, forgot-password
â”‚   â”‚   â”œâ”€â”€ login/
â”‚   â”‚   â”œâ”€â”€ register/
â”‚   â”‚   â””â”€â”€ forgot-password/
â”‚   â”œâ”€â”€ (platform)/          # Area logada (com layout de navegacao)
â”‚   â”‚   â”œâ”€â”€ admin/           # Painel admin (materias, cursos, unidades, licoes, exercicios)
â”‚   â”‚   â”œâ”€â”€ aluno/           # Dashboard aluno (progresso, badges, ranking, tarefas, tutor IA)
â”‚   â”‚   â”œâ”€â”€ professor/       # Painel professor (turmas, alunos, relatorios, atribuicoes)
â”‚   â”‚   â”œâ”€â”€ materias/        # Navegacao por materias > cursos > unidades > licoes
â”‚   â”‚   â”œâ”€â”€ licao/[id]/      # Pagina de licao (artigo, video, exercicio, quiz)
â”‚   â”‚   â”œâ”€â”€ avaliacao/[id]/  # Avaliacoes e provas
â”‚   â”‚   â””â”€â”€ perfil/          # Perfil do usuario (editar nome, foto, senha)
â”‚   â”œâ”€â”€ api/                 # API Routes
â”‚   â”‚   â”œâ”€â”€ ai/chat/         # Endpoint do tutor IA (Claude)
â”‚   â”‚   â”œâ”€â”€ assessments/     # CRUD de avaliacoes
â”‚   â”‚   â”œâ”€â”€ progress/        # Registro de progresso (licao, curso, exercicio)
â”‚   â”‚   â””â”€â”€ push/            # Notificacoes push (subscribe, send)
â”‚   â”œâ”€â”€ auth/callback/       # Callback OAuth Supabase
â”‚   â”œâ”€â”€ explorar/            # Pagina publica de exploracao
â”‚   â”œâ”€â”€ sobre/               # Pagina "Sobre"
â”‚   â”œâ”€â”€ globals.css          # Estilos globais + variaveis CSS
â”‚   â””â”€â”€ layout.tsx           # Root layout (fontes, providers, metadata)
â”‚
â”œâ”€â”€ components/
â”‚   â””â”€â”€ ui/                  # 27 componentes shadcn/ui (button, card, dialog, etc.)
â”‚
â”œâ”€â”€ lib/
â”‚   â”œâ”€â”€ supabase/
â”‚   â”‚   â”œâ”€â”€ server.ts        # Supabase client para Server Components/Actions
â”‚   â”‚   â””â”€â”€ client.ts        # Supabase client para Client Components
â”‚   â”œâ”€â”€ ai/                  # Integracao com Anthropic Claude
â”‚   â”œâ”€â”€ animations.ts        # Variantes Framer Motion
â”‚   â”œâ”€â”€ constants.ts         # Constantes do app
â”‚   â”œâ”€â”€ rate-limit.ts        # Rate limiting para APIs
â”‚   â”œâ”€â”€ sanitize.ts          # Sanitizacao de inputs
â”‚   â””â”€â”€ utils.ts             # Utilitarios (cn, formatDate, etc.)
â”‚
â”œâ”€â”€ db/                      # [LEGADO] Schemas Drizzle â€” nao usado pelo app
â”‚   â”œâ”€â”€ schema/              # Definicoes de tabelas
â”‚   â”œâ”€â”€ queries/             # Queries (substituidas por Supabase client)
â”‚   â””â”€â”€ migrations/          # SQL de migracao e RLS policies
â”‚
sql/                         # Scripts SQL de seed
â”œâ”€â”€ seed-materias.sql        # Subjects + Courses + Units iniciais (BNCC)
â”œâ”€â”€ seed-6ano-curriculum.sql # Unidades e licoes do 6Â° ano
â””â”€â”€ seed-extracurricular-ARCKHÉ.sql  # LEGADO (quebrado); use apply-extracurricular-seed.ts

seed-7-8-9ano.ts             # Script TS para popular 7Â°-9Â° ano com conteudo rico
apply-extracurricular-seed.ts # Script TS para popular cursos ARCKHÉ Club
```

---

## Banco de Dados

### Areas do Conhecimento (Subjects)

| # | Area | Slug | Cor |
|---|------|------|-----|
| 1 | Matematica e suas Tecnologias | `matematica` | #3B82F6 |
| 2 | Ciencias da Natureza e suas Tecnologias | `ciencias-natureza` | #10B981 |
| 3 | Ciencias Humanas e Sociais Aplicadas | `ciencias-humanas` | #F59E0B |
| 4 | Linguagens e suas Tecnologias | `linguagens` | #8B5CF6 |
| 5 | Tecnologia e Inovacao | `tecnologia-inovacao` | â€” |
| 6 | Artes e Criatividade | `artes-criatividade` | â€” |

### Hierarquia de Conteudo

```
Subject (Materia)
â””â”€â”€ Course (Curso/Disciplina) â€” ex: Algebra, Historia do Brasil
    â””â”€â”€ Unit (Unidade) â€” ex: Equacoes do 1Â° Grau (7Â° ano)
        â””â”€â”€ Lesson (Licao) â€” ex: O que e uma Equacao?
            â””â”€â”€ Lesson Content (article_body, video_url, exercise_data)
```

### Tabelas Principais

| Tabela | Descricao |
|--------|-----------|
| `profiles` | Perfis de usuario (nome, role, serie, avatar) |
| `subjects` | Areas do conhecimento (BNCC) |
| `courses` | Cursos/disciplinas dentro de cada area |
| `units` | Unidades tematicas dentro de cada curso |
| `lessons` | Licoes individuais (article, video, exercise, quiz) |
| `lesson_content` | Conteudo da licao (article_body HTML, video_url, exercise_data JSON) |
| `lesson_progress` | Progresso do aluno por licao |
| `course_progress` | Progresso agregado por curso |
| `student_stats` | Estatisticas do aluno (XP, streak, licoes completas) |
| `student_enrollments` | Matriculas em cursos |
| `classes` | Turmas criadas por professores |
| `class_students` | Alunos em cada turma |
| `assessments` | Avaliacoes/provas |
| `badges` | Conquistas desbloqueaeis |
| `student_badges` | Badges conquistadas por aluno |

### Conteudo Disponivel

| Serie | Unidades | Licoes | Conteudo HTML |
|-------|----------|--------|---------------|
| 6Â° ano | ~15 | 48 | Estrutura apenas (sem article_body) |
| 7Â° ano | 11 | 22 | HTML rico com ilustracoes SVG |
| 8Â° ano | 9 | 15 | HTML rico com ilustracoes SVG |
| 9Â° ano | 11 | 20 | HTML rico com ilustracoes SVG |
| Extracurricular | 14 | 49 | HTML completo |
| **Total** | **~60** | **~154 com conteudo** | |

---

## Roles e Permissoes

| Role | Acesso |
|------|--------|
| `aluno` | Dashboard, materias, licoes, progresso, badges, tutor IA, perfil |
| `professor` | Tudo do aluno + turmas, relatorios, atribuir tarefas, ver alunos |
| `admin` | Tudo + painel admin (CRUD de materias, cursos, unidades, licoes) |

A autenticacao usa Supabase Auth com RLS (Row Level Security). A funcao `get_my_role()` evita recursao nas policies.

---

## Como Rodar Localmente

### Pre-requisitos

- Node.js 20+
- pnpm
- Conta Supabase (projeto criado)

### Setup

```bash
# 1. Clone o repositorio
git clone https://github.com/linnoff88-dev/ARCKHÉacademia.git
cd ARCKHÉacademia

# 2. Instale dependencias
pnpm install

# 3. Configure variaveis de ambiente
cp .env.example .env.local
# Preencha com suas credenciais Supabase:
#   NEXT_PUBLIC_SUPABASE_URL=
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=
#   SUPABASE_SERVICE_ROLE_KEY=
#   DATABASE_URL=
#   ANTHROPIC_API_KEY= (opcional, para tutor IA)

# 4. Banco: as migracoes oficiais ficam em supabase/migrations/ (na ordem certa)
#   Local (Docker):  npx supabase start      (aplica migrations + seeds do config.toml)
#   Hospedado:       npx supabase link && npx supabase db push
#                    depois rode sql/seed-materias.sql, sql/migration-grade-levels.sql
#                    e sql/seed-6ano-curriculum.sql
#   Passo a passo completo e contas de teste: REVISAO-2026-10.md
#   (src/db/migrations/ e o historico antigo do drizzle; nao rode no banco)

# 5. (Opcional) Popule conteudo das series com HTML rico
export $(grep -v '^#' .env.local | xargs)
npx tsx seed-7-8-9ano.ts
npx tsx apply-extracurricular-seed.ts

# 6. Inicie o servidor de desenvolvimento
pnpm dev
```

O app estara disponivel em `http://localhost:3000`.

### Scripts Disponiveis

| Comando | Descricao |
|---------|-----------|
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Build de producao |
| `pnpm start` | Servidor de producao |
| `pnpm lint` | Lint com ESLint |
| `pnpm test` | Testes unitarios (Vitest) |
| `pnpm test:e2e` | Testes E2E (Playwright) |

---

## Deploy (Vercel)

O projeto esta configurado para deploy automatico na Vercel:

1. Conecte o repositorio GitHub a Vercel
2. Configure as variaveis de ambiente no dashboard da Vercel
3. Cada push no branch `main` faz deploy automatico

**Configuracoes:**
- Framework: Next.js (detectado automaticamente)
- Build Command: `pnpm build`
- Arquivo `vercel.json` inclui headers de seguranca (CSP, HSTS, X-Frame-Options)

> **Nota:** O app usa exclusivamente a API REST do Supabase (nao conexao TCP direta), o que garante compatibilidade com o ambiente serverless da Vercel.

---

## Funcionalidades por Area

### Aluno
- Dashboard com progresso geral, XP, streak e estatisticas
- Navegacao por materias â†’ cursos â†’ unidades â†’ licoes
- Visualizacao de artigos com HTML rico e ilustracoes SVG inline
- Exercicios interativos e quizzes com feedback imediato
- Tutor IA (Claude) para tirar duvidas sobre qualquer materia
- Sistema de badges e conquistas
- Ranking entre alunos da turma
- Perfil editavel (nome, serie, avatar, senha)

### Professor
- Criar e gerenciar turmas
- Adicionar/remover alunos de turmas
- Atribuir licoes e avaliacoes
- Relatorios de progresso por turma e por aluno individual
- Visualizar desempenho detalhado de cada aluno

### Admin
- Dashboard com estatisticas (total de alunos, professores, cursos, licoes)
- CRUD completo de materias (subjects) com drag-and-drop para reordenar
- CRUD completo de cursos (courses)
- Gerenciamento de unidades e licoes
- Ativar/desativar conteudo
- Gerenciamento de exercicios

---

## Arquitetura de Dados

### Acesso ao Banco

Todas as queries do app usam o **Supabase Client** (REST API via `@supabase/ssr`):

```typescript
// Server Component / Server Action
import { createClient } from "@/lib/supabase/server";
const supabase = await createClient();
const { data } = await supabase.from("lessons").select("*").eq("id", id);
```

O banco usa snake_case (`unit_id`, `is_active`). Os componentes client esperam camelCase (`unitId`, `isActive`), entao o mapeamento e feito na camada server.

### RLS (Row Level Security)

Todas as tabelas tem RLS ativo. Policies usam `auth.uid()` e a funcao helper `get_my_role()` para evitar recursao:

```sql
CREATE FUNCTION public.get_my_role() RETURNS TEXT AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$$ LANGUAGE sql SECURITY DEFINER STABLE;
```

---

## Licenca

Projeto privado do Instituto ARCKHÉ.

---

<div align="center">
  <img src="capa/logo.svg" alt="Arckhé AI" height="32" />
  <p><strong>Arckhé AI</strong></p>
</div>