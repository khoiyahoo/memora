import { en } from "@/locales/en";
import { vi, type MessageKey } from "@/locales/vi";

export const LANGUAGES = ["vi", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "vi";
export const LANGUAGE_STORAGE_KEY = "memora.language";

const MESSAGES: Record<Language, Record<MessageKey, string>> = { vi, en };

export function parseLanguage(value: string | null | undefined): Language {
  return LANGUAGES.find((language) => language === value) ?? DEFAULT_LANGUAGE;
}

export function readStoredLanguage(storage: Pick<Storage, "getItem">): Language {
  try {
    return parseLanguage(storage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

/** Returns false when storage is blocked (private mode), so the caller can keep the choice in memory. */
export function writeStoredLanguage(storage: Pick<Storage, "setItem">, language: Language): boolean {
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, language);
    return true;
  } catch {
    return false;
  }
}

export function translate(language: Language, key: MessageKey): string {
  return MESSAGES[language][key];
}
