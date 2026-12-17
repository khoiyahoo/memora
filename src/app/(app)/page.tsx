"use client";

import { LanguageToggle } from "@/components/ui/language-toggle";
import { useLanguage } from "@/lib/i18n/use-language";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main>
      <header className="flex justify-end">
        <LanguageToggle />
      </header>
      <h1 className="mt-10 text-title font-bold">{t("common.appName")}</h1>
      <p className="mt-2 text-base text-ink-soft">{t("home.tagline")}</p>
      <p className="mt-6 text-small text-ink-soft">{t("home.placeholder")}</p>
    </main>
  );
}
