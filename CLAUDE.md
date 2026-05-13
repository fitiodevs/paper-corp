# CLAUDE.md

Resumo operacional pra Claude Code (claude.ai/code) trabalhar dentro desse repo.

Esse é um **fork** público do `paperclipai/paperclip` mantido por `fitiodevs`.
Veja [README.md](README.md), [NOTICE](NOTICE) e [CHANGELOG.md](CHANGELOG.md)
pra contexto histórico e atribuição legal.

Pra contribuir no upstream original (não nesse fork), use o doc deles em
[AGENTS.md](AGENTS.md) — esse arquivo é apenas o overlay do fork.

---

## Projeto

**paper-corp** — fork de `paperclipai/paperclip` que adiciona i18n
(`react-i18next`) + pt-BR + defaults amigáveis pra deployment solo.

**Stack** (herdada do upstream): Node 20+, pnpm 9.15+, TypeScript 5, React 19,
Vite, embedded PGlite, Drizzle ORM, React Query, Tailwind v4. Monorepo pnpm
(workspaces em `server/`, `ui/`, `packages/*`, `cli/`).

---

## Commands

```bash
pnpm install                                                # deps
pnpm dev                                                    # API + UI watch em :3100
pnpm dev:server                                             # só server
pnpm dev:ui                                                 # só UI
pnpm --filter @paperclipai/ui typecheck                     # tsc -b da UI (rodar antes de commit i18n)
pnpm -r typecheck                                           # typecheck workspace inteiro
pnpm test                                                   # vitest (default, sem browser)
pnpm test:e2e                                               # playwright (opt-in)
pnpm build                                                  # build all
pnpm db:generate                                            # gerar migration após mudar schema
pnpm db:migrate                                             # aplicar
```

PATH quirk no setup local — Node em `~/.nvm/versions/node/v24.15.0/bin/`
sem `nvm.sh`. Exporte antes:

```bash
export PATH="$HOME/.nvm/versions/node/v24.15.0/bin:$PATH"
export PAPERCLIP_TELEMETRY_DISABLED=1
```

---

## Branches e remotes

| Branch | Significado |
|---|---|
| `main` | Default. Working branch. Carrega mods do fork. **Trabalho do dia-a-dia mora aqui.** |
| `paper-v1` | Snapshot frozen da v1 (release). NÃO commitar diretamente — só fast-forward de versão major futura. |
| `master` | Espelho de `upstream/master` pra sync. **NÃO mexer.** Atualizado via `git fetch upstream && git checkout master && git merge --ff-only upstream/master`. |

```
remote origin    → github.com/fitiodevs/paper-corp.git
remote upstream  → github.com/paperclipai/paperclip.git
```

Versões futuras com breaking change: branch nova `paper-v2`, `paper-v3`, etc.
Snapshots da `paper-vN` ficam congelados eternamente.

---

## Estrutura fork-specific

```
paper-corp/
├── ui/src/i18n/                       # ← fork: infra de tradução
│   ├── index.ts                       # config react-i18next + LanguageDetector
│   ├── locales/
│   │   ├── README.md                  # guia pra contribuir tradução
│   │   ├── en/                        # CANONICAL — toda chave nova entra aqui primeiro
│   │   │   ├── common.json
│   │   │   └── nav.json
│   │   └── pt-BR/                     # paralela ao en/ — mesmas chaves
│   │       ├── common.json
│   │       └── nav.json
├── ui/src/components/LanguageSwitcher.tsx  # ← fork: dropdown EN·PT-BR no AccountMenu
├── LICENSE                             # MIT — copyright Paperclip AI preservado + nosso
├── NOTICE                              # atribuição formal + modifications summary
├── README.md                           # fork-focused
├── README.upstream.md                  # README original Paperclip preservado verbatim
├── CHANGELOG.md                        # log de mudanças do fork
├── CITATION.cff                        # citation file format
└── CLAUDE.md                           # ← esse arquivo
```

Resto da estrutura é herdado do upstream — veja `AGENTS.md` deles.

---

## Glossário pt-BR canônico

Decisão registrada na sessão de 2026-05-13: **tradução literal upstream-friendly**,
não vocabulário próprio. Isso facilita PR pro paperclipai/paperclip futuro.

| Upstream EN | pt-BR canônico | NÃO usar |
|---|---|---|
| Agent / Agents | Agente / Agentes | ~~Persona~~, ~~Bot~~ |
| Company | Empresa | ~~Produto~~, ~~Organização~~ |
| Issue / Issues | Tarefa / Tarefas | ~~Tíquete~~, ~~Ticket~~, ~~Issue~~ |
| Routine | Rotina | — |
| Goal | Meta | ~~Objetivo~~ |
| Project | Projeto | — |
| Workspace | Workspace | ~~Espaço de trabalho~~ (manter jargão) |
| Skill | Skill | ~~Habilidade~~ (manter jargão) |
| Inbox | Caixa de entrada | — |
| Dashboard | Painel | — |
| Settings | Configurações | — |
| Costs | Custos | — |
| Activity | Atividade | — |
| Org | Organização | — |
| Sign out | Sair | — |
| Edit | Editar | — |
| Done | Concluído | — |

Quando em dúvida sobre um termo novo, prefere a tradução mais literal e
neutra. Não introduza vocabulário Fitio-específico ("persona", "produto") —
fork deve ser percebido como **versão pt-BR universal** do Paperclip, não
um produto separado.

---

## Workflow padrão de tradução

Pra cada componente novo a migrar:

1. `Read` o `.tsx` alvo — identificar strings hardcoded (JSX children, `placeholder`, `aria-label`, `title`, `label`, toast titles/bodies).
2. Decidir namespace: `nav.json` se for nav/sidebar, `common.json` se for reusável (Save/Cancel/Edit), ou criar novo (`agents.json`, `issues.json`, etc.) se for um domínio próprio.
3. Adicionar chaves em `ui/src/i18n/locales/en/<ns>.json` PRIMEIRO (canon).
4. Adicionar mesmas chaves em `ui/src/i18n/locales/pt-BR/<ns>.json` (mesma estrutura, valores traduzidos).
5. No `.tsx`:
   - `import { useTranslation } from "react-i18next";`
   - `const { t } = useTranslation("<namespace>");`
   - Trocar string hardcoded por `t("chave")`.
6. Pra interpolação: `t("chave", { name, count })` + chave com `{{name}}` / `{{count}}` no JSON.
7. Pra const arrays de labels (sort choices, etc.): mover pra dentro do componente com `useMemo([…], [t])` pra reagir à troca de idioma.
8. `pnpm --filter @paperclipai/ui typecheck` — tem que dar verde.
9. `git diff --stat` — confere escopo. Commit com mensagem `feat(i18n): <descrição> [+N chaves]`.

---

## Regras invioláveis

1. **NÃO** `git push --tags`. Upstream tem 300+ tags (canários, releases). Push só de tags específicas: `git push origin v1.0.0 pre-fitio-baseline`.
2. **NÃO** rebase forçado em `main` ou `paper-v1`. São públicas.
3. **NÃO** mexer em `master` local. É espelho. Sync via `merge --ff-only upstream/master`.
4. **NÃO** mexer em arquivos `releases/`, `pnpm-lock.yaml` à mão, `*.test.tsx` sem motivo. São território upstream.
5. **NÃO** remover o copyright `Copyright (c) 2025 Paperclip AI` da `LICENSE`. MIT obriga preservar.
6. **NÃO** mudar a linguagem do CLAUDE.md em si nem do `AGENTS.md` — esses são docs pra agentes que esperam inglês/pt-BR mistos OK.
7. **NÃO** adicionar deps novas sem necessidade clara. Antes de `pnpm add`, checar `package.json` do workspace alvo.
8. **NÃO** commitar `.env`, secrets, `~/.paperclip/instances/default/db/` (DB local).
9. **NÃO** rodar `flutter` em nada — esse repo é Node/React puro, fora do Fitio Flutter.
10. **EM ESPECIAL:** ao adicionar chave i18n nova, sempre nas DUAS locales (en + pt-BR) — typecheck não pega chave faltante, runtime mostra `key.path` literal.

---

## Roadmap i18n

| Sprint | Conteúdo | Estado | Strings |
|---|---|---|---|
| Sprint 0 | Infra (react-i18next, LanguageSwitcher, Sidebar piloto) | ✅ `30bceb09` | ~15 |
| Lote 1.5 | Sub-componentes sidebar + BreadcrumbBar | ✅ `68ab4beb` | ~38 |
| Lote 1.7 | Refator Onboarding/NewAgent (strings hardcoded do `a0a23706`) | ⏳ | ~15 |
| Lote 2 | Pages `/agents` (list + detail + edit + AgentConfigForm) | ⏳ | ~120 |
| Lote 3 | Issues/tarefas (core workflow) | ⏳ | ~120 |
| Lote 4 | Companies + Settings + Invites | ⏳ | ~50 |
| Lote 5 | Projects detail + Goals + Routines | ⏳ | ~50 |
| Lote 6 | Plugins + Adapters + Costs + Misc | ⏳ | ~90 |
| **PR upstream** | Propor i18n pro `paperclipai/paperclip` | ⏳ | — |

PR upstream planejado pra **depois do Lote 2** — aí já tem payload suficiente
(~290 strings cobertas) pra valer code review do upstream maintainer.

---

## Quando sync com upstream

`paperclipai/paperclip` é muito ativo (push diário, 300+ tags em 2 meses).
Sync recomendado: **semanal ou ao iniciar novo lote**.

```bash
git fetch upstream
git checkout master
git merge --ff-only upstream/master      # se falhar → upstream rebasou; lidar caso a caso
git checkout main
git merge master                          # ou rebase, dependendo do tamanho do delta
# resolver conflitos preferindo NOSSAS mudanças em arquivos i18n
# preferindo UPSTREAM em arquivos não tocados pelo fork
pnpm install                              # caso lockfile tenha mudado
pnpm --filter @paperclipai/ui typecheck
```

Se upstream introduzir strings novas em arquivos já migrados pra `t()`,
adicione as chaves novas em `en.json` + `pt-BR.json` antes de commitar a merge.

---

## Anti-patterns

- **Não** crie tradução parcial (chave EN mas não pt-BR, ou vice-versa). Sempre os dois.
- **Não** dependa de inglês como fallback runtime se o pt-BR está faltando — sempre traduza tudo no mesmo commit.
- **Não** mude strings que já estão em `t()` sem atualizar TODAS as locales (en, pt-BR, e futuras).
- **Não** introduza branding "Fitio Ops" em código novo — é cosmético do fork, vai sair se upstream adotar brand configurável. Use `<title>` / `manifest.json` apenas.
- **Não** crie docs `.md` novos sem pedido explícito.

---

## Memory + handoffs

Esse repo NÃO tem o memory system do Fitio (não é Flutter). Sessões longas
devem ser salvas em [`memory/sessions/<YYYY-MM-DD-HHMM-slug>.md`](memory/sessions)
quando criado, seguindo o padrão `atlas-save` do design-workflow.

Pra contexto histórico do nascimento do fork: ver handoff da sessão
de **2026-05-13** no repo Fitio Flutter (`~/Fitio/fitio/memory/sessions/2026-05-13-1402-paper-corp-fork-bootstrap.md`).
