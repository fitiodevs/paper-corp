# paper-corp

> A community fork of **[Paperclip](https://github.com/paperclipai/paperclip)** with
> first-class internationalization (i18n) and Brazilian Portuguese support.

[![Upstream](https://img.shields.io/badge/upstream-paperclipai%2Fpaperclip-blue)](https://github.com/paperclipai/paperclip)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Status](https://img.shields.io/badge/status-v1-orange)]()

paper-corp is **not** a competitor or a hard divergence. It is a friendly fork
whose goal is to:

1. Add features that benefit the broader Paperclip community (starting with i18n).
2. Track upstream closely and contribute meaningful changes back via PRs.
3. Provide a tested staging ground for non-English speakers and product teams
   who want a translated UI today, while upstream evaluates the same work.

If you are looking for **the canonical Paperclip product**, please use upstream:
👉 https://github.com/paperclipai/paperclip

If you want to **try Paperclip in Portuguese (or contribute another locale)**,
you are in the right place.

---

## What's different from upstream

| Area | Upstream | paper-corp |
|---|---|---|
| Default UI language | English-only (hardcoded strings) | i18next-based, `en` + `pt-BR` |
| Language switcher | — | In `SidebarAccountMenu` |
| Heartbeat default | 30 s | 300 s (5 min, friendlier to solo deployments) |
| UI brand | Paperclip | Fitio Ops (fork identifier — easy to revert if upstreamed) |

See [NOTICE](NOTICE) and [CHANGELOG.md](CHANGELOG.md) for the full list of
modifications, commit by commit.

> The original Paperclip README — kept verbatim for reference — lives at
> [`README.upstream.md`](README.upstream.md).

---

## Quickstart

paper-corp uses the same setup as upstream Paperclip.

```bash
git clone https://github.com/fitiodevs/paper-corp.git
cd paper-corp
pnpm install
pnpm dev
```

This starts:
- API: `http://localhost:3100`
- UI:  `http://localhost:3100` (Vite middleware in dev)

> Requirements: Node.js 20+, pnpm 9.15+

The default deployment mode is `local_trusted` (loopback only, no auth — safe
for personal use). All upstream `npx paperclipai onboard` flows continue to
work; see [`README.upstream.md`](README.upstream.md) for the full guide.

---

## Switching language

1. Open the **account menu** in the sidebar footer.
2. Click **Language** (between "Documentation" and the theme toggle).
3. Pick **English** or **Portuguese (Brazil)**.

Your choice persists in `localStorage` under the key `paperclip.locale`.
The fallback locale is `en`.

---

## Contributing a translation

If you want to add another locale (say, `es`, `fr`, or `de`):

1. Copy `ui/src/i18n/locales/en/` → `ui/src/i18n/locales/<your-locale>/`.
2. Translate each `<namespace>.json` (keep keys identical to `en/`).
3. Register the locale in [`ui/src/i18n/index.ts`](ui/src/i18n/index.ts) by
   importing the new files and appending the code to `SUPPORTED_LOCALES`.
4. Add a label key in `common.json` under `language.<your-locale>`.
5. Open a PR — we'll review and merge.

A typical translation PR touches ~6 small JSON files. No code changes needed.

Detailed instructions: [`ui/src/i18n/locales/README.md`](ui/src/i18n/locales/README.md).

---

## Relationship with upstream Paperclip

paper-corp is a **friendly fork**, not a hostile one. Concretely:

- **Attribution.** Every upstream copyright header is preserved (see [LICENSE](LICENSE)
  and [NOTICE](NOTICE)). All upstream code is unchanged unless explicitly noted
  in [CHANGELOG.md](CHANGELOG.md).
- **Tracking.** The local `master` branch tracks `paperclipai/paperclip:master`.
  We rebase / merge upstream regularly. The `main` and `paper-v1` branches
  carry the fork's modifications.
- **Upstreaming.** Where reasonable, fork changes (especially i18n
  infrastructure and translation files) will be offered back as PRs to
  upstream. If accepted, the fork can shrink accordingly.
- **Trademark.** "Paperclip" and the Paperclip logo are property of Paperclip AI.
  We use those names solely for accurate attribution. The fork's own
  identifier is "paper-corp" (repo) / "Fitio Ops" (in-UI default brand).

If you maintain Paperclip and would like us to change anything — branding,
attribution, naming — please open an issue and we'll respond promptly.

---

## Branches

| Branch | Meaning |
|---|---|
| `main` | Default branch. Carries the latest fork changes. Released as `paper-v1`. |
| `paper-v1` | Frozen snapshot of v1 (initial release of the fork). |
| `master` | Mirror of `paperclipai/paperclip:master` (upstream reference for sync / rebase). |

Future fork major versions will land on `paper-v2`, `paper-v3`, etc.

---

## License

MIT — see [LICENSE](LICENSE).

Both upstream Paperclip and this fork are MIT-licensed. The fork preserves the
upstream copyright and adds its own copyright header for fork-specific
contributions. See [NOTICE](NOTICE) for the formal attribution and a
modifications summary.

---

## Citation

If you reference paper-corp in academic or technical writing, please use
[`CITATION.cff`](CITATION.cff) (Citation File Format) or the following:

```
Fitio Devs (2026). paper-corp: a Brazilian Portuguese / i18n fork of Paperclip.
https://github.com/fitiodevs/paper-corp
```

Please also cite upstream Paperclip:

```
Paperclip AI (2025). Paperclip: open-source orchestration for AI agents.
https://github.com/paperclipai/paperclip
```

---

## Contact

- Fork issues / translations: https://github.com/fitiodevs/paper-corp/issues
- Upstream issues (anything not fork-specific): https://github.com/paperclipai/paperclip/issues
