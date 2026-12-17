import { describe, expect, it } from "vitest";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  parseLanguage,
  readStoredLanguage,
  translate,
  writeStoredLanguage,
} from "./language";

function fakeStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

describe("parseLanguage", () => {
  it("accepts vi and en", () => {
    expect(parseLanguage("vi")).toBe("vi");
    expect(parseLanguage("en")).toBe("en");
  });

  it("falls back to Vietnamese for anything else", () => {
    expect(parseLanguage(null)).toBe(DEFAULT_LANGUAGE);
    expect(parseLanguage(undefined)).toBe(DEFAULT_LANGUAGE);
    expect(parseLanguage("fr")).toBe(DEFAULT_LANGUAGE);
  });
});

describe("stored language", () => {
  it("reads a saved language", () => {
    expect(readStoredLanguage(fakeStorage({ [LANGUAGE_STORAGE_KEY]: "en" }))).toBe("en");
  });

  it("uses the default when nothing is saved", () => {
    expect(readStoredLanguage(fakeStorage())).toBe(DEFAULT_LANGUAGE);
  });

  it("uses the default when storage throws", () => {
    const blocked = {
      getItem: () => {
        throw new Error("blocked");
      },
    };
    expect(readStoredLanguage(blocked)).toBe(DEFAULT_LANGUAGE);
  });

  it("writes the language and reports a blocked storage", () => {
    const storage = fakeStorage();
    writeStoredLanguage(storage, "en");
    expect(storage.getItem(LANGUAGE_STORAGE_KEY)).toBe("en");

    const blocked = {
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(writeStoredLanguage(blocked, "vi")).toBe(false);
    expect(writeStoredLanguage(storage, "vi")).toBe(true);
  });
});

describe("translate", () => {
  it("returns text in the chosen language", () => {
    expect(translate("vi", "language.switch")).toBe("Đổi ngôn ngữ");
    expect(translate("en", "language.switch")).toBe("Change language");
  });
});
