import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  LanguageContext,
  resolveInitialLanguage,
  translations,
  type Language,
  type LanguageContextValue,
  type Translator,
} from './languageContext';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() =>
    resolveInitialLanguage(window.location.hash, window.location.search),
  );

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem('language', nextLanguage);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useMemo<Translator>(() => {
    const dictionary = translations[language];
    return (key) => dictionary[key];
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
