# Localization

Paperclip UI uses [react-i18next](https://react.i18next.com/) for translations.

## Structure

```
locales/
├── en/                 # English (canonical — source of truth)
│   ├── common.json     # Shared strings (buttons, labels, etc.)
│   └── nav.json        # Sidebar / navigation
└── pt-BR/              # Brazilian Portuguese
    ├── common.json
    └── nav.json
```

Each subdirectory under `locales/` is one locale, registered in
[`src/i18n/index.ts`](../index.ts). Each `.json` file under a locale is one
**namespace** (lazy-loadable scope of strings).

## Adding a new locale

1. Copy `locales/en/` → `locales/<locale-code>/`.
2. Translate values (keep keys identical to `en/`).
3. Register the locale in `src/i18n/index.ts`:
   ```ts
   import esCommon from "./locales/es/common.json";
   import esNav from "./locales/es/nav.json";

   export const SUPPORTED_LOCALES = ["en", "pt-BR", "es"] as const;
   const resources = {
     // ...
     es: { common: esCommon, nav: esNav },
   };
   ```
4. Add the option to `LanguageSwitcher` (and a label in `common.json` under
   `language.<locale>`).

## Adding new strings

1. Add the key to the relevant `en/<namespace>.json` first.
2. Add the same key with translation in every other locale file.
3. Use it in components via `useTranslation`:
   ```tsx
   import { useTranslation } from "react-i18next";

   const { t } = useTranslation("nav");
   return <span>{t("dashboard")}</span>;
   ```

## Diff workflow (upstream sync)

When pulling changes from upstream `paperclipai/paperclip`:

1. Compare `en/*.json` between branches.
2. New keys in upstream → translate and add to `pt-BR/*.json`.
3. Removed keys in upstream → remove from `pt-BR/*.json`.

A future helper script (`pnpm i18n:diff`) will automate this.
