import { useTranslation } from "react-i18next";
import { Check, Languages } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/i18n";
import { cn } from "@/lib/utils";

const LOCALE_LABEL_KEY: Record<SupportedLocale, string> = {
  en: "language.english",
  "pt-BR": "language.portugueseBrazil",
};

interface LanguageSwitcherProps {
  onChange?: () => void;
}

export function LanguageSwitcher({ onChange }: LanguageSwitcherProps) {
  const { t, i18n } = useTranslation("common");
  const currentLocale = (SUPPORTED_LOCALES as readonly string[]).includes(i18n.resolvedLanguage ?? "")
    ? (i18n.resolvedLanguage as SupportedLocale)
    : "en";
  const currentLabel = t(LOCALE_LABEL_KEY[currentLocale]);

  const handleSelect = async (locale: SupportedLocale) => {
    if (locale === currentLocale) return;
    await i18n.changeLanguage(locale);
    onChange?.();
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-accent/60"
        >
          <span className="mt-0.5 rounded-lg border border-border bg-background/70 p-2 text-muted-foreground">
            <Languages className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-foreground">{t("language.label")}</span>
            <span className="block text-xs text-muted-foreground">{currentLabel}</span>
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent side="right" align="start" sideOffset={8} className="w-56 p-1">
        {SUPPORTED_LOCALES.map((locale) => {
          const isActive = locale === currentLocale;
          return (
            <button
              key={locale}
              type="button"
              onClick={() => void handleSelect(locale)}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                isActive ? "bg-accent text-foreground" : "text-foreground hover:bg-accent/60",
              )}
            >
              <span>{t(LOCALE_LABEL_KEY[locale])}</span>
              {isActive ? <Check className="size-4 text-foreground" /> : null}
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
