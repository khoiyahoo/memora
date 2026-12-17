import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/lib/i18n/language-provider";
import { useLanguage } from "@/lib/i18n/use-language";
import { LanguageToggle } from "./language-toggle";

function Tagline() {
  const { t } = useLanguage();
  return <p>{t("home.tagline")}</p>;
}

function renderToggle() {
  return render(
    <LanguageProvider>
      <LanguageToggle />
      <Tagline />
    </LanguageProvider>,
  );
}

describe("LanguageToggle", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("shows Vietnamese by default", () => {
    renderToggle();
    expect(screen.getByText("Sổ ghi chú thông minh của bạn")).toBeTruthy();
    expect(screen.getByRole("button", { name: "VI" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("switches text to English and back", () => {
    renderToggle();
    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(screen.getByText("Your smart notebook")).toBeTruthy();
    expect(document.documentElement.lang).toBe("en");

    fireEvent.click(screen.getByRole("button", { name: "VI" }));
    expect(screen.getByText("Sổ ghi chú thông minh của bạn")).toBeTruthy();
  });

  it("remembers the choice after a reload", () => {
    const first = renderToggle();
    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    first.unmount();

    renderToggle();
    expect(screen.getByText("Your smart notebook")).toBeTruthy();
  });
});
