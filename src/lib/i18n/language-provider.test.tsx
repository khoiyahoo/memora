import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { LanguageProvider } from "./language-provider";
import { useLanguage } from "./use-language";

function Tagline() {
  const { t } = useLanguage();
  return <p>{t("home.tagline")}</p>;
}

function renderApp() {
  return render(
    <LanguageProvider>
      <LanguageToggle />
      <Tagline />
    </LanguageProvider>,
  );
}

describe("LanguageProvider with blocked storage", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("still switches language in memory when localStorage writes throw", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    renderApp();
    expect(screen.getByText("Sổ ghi chú thông minh của bạn")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(screen.getByText("Your smart notebook")).toBeTruthy();
    expect(screen.getByRole("button", { name: "EN" }).getAttribute("aria-pressed")).toBe("true");
    expect(document.documentElement.lang).toBe("en");

    fireEvent.click(screen.getByRole("button", { name: "VI" }));
    expect(screen.getByText("Sổ ghi chú thông minh của bạn")).toBeTruthy();
  });

  it("returns to reading localStorage once writes work again", () => {
    renderApp();
    fireEvent.click(screen.getByRole("button", { name: "EN" }));
    expect(window.localStorage.length).toBeGreaterThan(0);
    expect(screen.getByText("Your smart notebook")).toBeTruthy();
  });
});
