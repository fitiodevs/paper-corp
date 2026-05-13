# Changelog

All notable changes to **paper-corp** (the fork) are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project loosely follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html)
on the fork dimension. Upstream Paperclip's versioning is independent and
documented in `releases/` and the upstream `CHANGELOG`-equivalent assets.

> Each fork release is also pinned as a frozen branch:
> `paper-v1`, `paper-v2`, … See [README.md](README.md#branches).

---

## [Unreleased]

Nothing yet.

---

## [v1.0.0] — 2026-05-13

First public release of the fork. Tracks upstream paperclipai/paperclip at
commit `b947a7d7` (`[codex] Improve local plugin development workflow (#5821)`).

### Added — internationalization

- **i18n infrastructure** (commit `30bceb09`).
  - Dependencies: `react-i18next`, `i18next`, `i18next-browser-languagedetector`.
  - New module `ui/src/i18n/` with locale loader and namespace registry.
  - Initial locales: `en` (canonical source of truth), `pt-BR` (Brazilian Portuguese).
  - Initial namespaces: `nav.json`, `common.json`.
  - Persisted user preference via `localStorage` key `paperclip.locale`.
  - `LanguageSwitcher` component mounted in `SidebarAccountMenu`.
  - Pilot migration of `Sidebar.tsx` to `t()` (~15 strings).
  - Documentation: `ui/src/i18n/locales/README.md` explaining how to add
    new locales and namespaces.

- **i18n lote 1.5** — sidebar / breadcrumb expansion (commit `68ab4beb`).
  - Migrated to `t()`: `SidebarSection`, `SidebarProjects`, `SidebarAgents`,
    `SidebarCompanyMenu`, `BreadcrumbBar`.
  - New keys (~38) across `nav.sort.*`, `nav.projects.*`, `nav.agents.*`,
    `nav.company.*`, `nav.section.*`, and `common.{done,edit,updating,signOut,signingOut}`.
  - Interpolation support for accessibility labels
    (`{{label}}`, `{{name}}`, `{{count}}`).

### Changed — defaults and branding

- **Branding + defaults** (commit `a0a23706`).
  - HTML `<title>` and PWA manifest renamed to **Fitio Ops** (fork identifier;
    will be reverted automatically if upstream adopts a configurable brand).
  - HTML `lang` attribute set to `pt-BR` to match the locale shipped by the fork.
  - `theme-color` and brand-related CSS custom properties tuned to the
    fork's primary palette (navy `#0817A1` light, vibrant `#3A58FA` dark)
    in `ui/index.html`, `ui/public/site.webmanifest`, and `ui/src/index.css`.
  - Onboarding and "new agent" copy translated to Brazilian Portuguese in
    `OnboardingWizard.tsx` and `NewAgent.tsx`. **Note:** these strings are
    still hardcoded; a follow-up will migrate them to the i18n system so the
    English copy is restored when the user picks `en`.
  - Heartbeat scheduler default raised from **30 s to 300 s** (5 min) in
    `server/src/config.ts`. Cheaper to run with paid models in solo use;
    can be overridden by the `HEARTBEAT_SCHEDULER_INTERVAL_MS` env var.

### Fork bookkeeping

- Forked from `paperclipai/paperclip` at `b947a7d7` (tag `pre-fitio-baseline`).
- `LICENSE` updated to add fork copyright while preserving the upstream
  Paperclip AI copyright verbatim. No license terms changed.
- `NOTICE` added (formal attribution, modifications summary, trademarks).
- `README.md` rewritten to describe the fork. The original upstream README
  is preserved verbatim as `README.upstream.md`.
- `CITATION.cff` added (Citation File Format).
- Original `origin` remote (`paperclipai/paperclip`) renamed to `upstream`.
- New branches: `main` (default, working) and `paper-v1` (frozen v1 snapshot).
- Local `master` branch retained as a reference mirror of
  `upstream/master` for future sync / rebase work.

### Known limitations / follow-ups

- **OnboardingWizard / NewAgent strings** are still hardcoded pt-BR.
  The next sprint (Lote 1.7) will migrate them to `t()` and add English
  fallbacks, so switching the locale back to `en` restores the original
  upstream copy.
- **No upstream PR yet.** The i18n work is intentionally landed in the fork
  first to validate scope and ergonomics. A PR to `paperclipai/paperclip`
  is planned after Lote 2 (Agents pages) — that should be a useful enough
  payload to be worth review.
- **Pages still in English:** `Issues`, `IssueDetail`, `Companies`,
  `Projects`, `Goals`, `Routines`, `Plugins`, `Adapters`, `Costs`,
  `Activity`, `Inbox`, `Dashboard`. These will be migrated in subsequent
  sprints (Lotes 2–6, see README roadmap).

[Unreleased]: https://github.com/fitiodevs/paper-corp/compare/v1.0.0...HEAD
[v1.0.0]: https://github.com/fitiodevs/paper-corp/releases/tag/v1.0.0
