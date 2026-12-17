"use client";

import { LANGUAGES } from "@/lib/i18n/language";
import { useLanguage } from "@/lib/i18n/use-language";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div role="group" aria-label={t("language.switch")} className="flex rounded-full border border-line-strong bg-surface p-1">
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={language === option}
          onClick={() => setLanguage(option)}
          className={`min-h-11 min-w-11 rounded-full px-3 text-small font-semibold ${
            language === option ? "bg-primary text-surface" : "text-ink-soft"
          }`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
