"use client";

import { createContext, useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { MessageKey } from "@/locales/vi";
import {
  DEFAULT_LANGUAGE,
  readStoredLanguage,
  translate,
  writeStoredLanguage,
  type Language,
} from "./language";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: MessageKey) => string;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

const listeners = new Set<() => void>();
let memoryLanguage: Language | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const getSnapshot = () => memoryLanguage ?? readStoredLanguage(window.localStorage);
const getServerSnapshot = () => DEFAULT_LANGUAGE;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = useCallback((next: Language) => {
    memoryLanguage = writeStoredLanguage(window.localStorage, next) ? null : next;
    listeners.forEach((listener) => listener());
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: (key: MessageKey) => translate(language, key) }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
