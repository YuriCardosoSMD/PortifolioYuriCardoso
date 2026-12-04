import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import {
  ThemeContext,
  readStoredThemePreference,
  resolveInitialDark,
  type ThemeContextValue,
} from './themeContext';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => void;
};

function applyThemeToDom(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
  const themeColor = dark ? '#110f17' : '#f6f5fa';
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', themeColor);
  });
}

function persistTheme(dark: boolean) {
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDarkState] = useState<boolean>(() => resolveInitialDark());

  const setDark = useCallback((nextDark: boolean) => {
    setDarkState(nextDark);
    persistTheme(nextDark);
    applyThemeToDom(nextDark);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextDark = !dark;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as DocumentWithViewTransition;

    if (!doc.startViewTransition || prefersReducedMotion) {
      setDark(nextDark);
      return;
    }

    doc.startViewTransition(() => {
      flushSync(() => {
        setDark(nextDark);
      });
    });
  }, [dark, setDark]);

  useEffect(() => {
    applyThemeToDom(dark);
  }, [dark]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (readStoredThemePreference() === null) {
        setDarkState(event.matches);
        applyThemeToDom(event.matches);
      }
    };

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ dark, setDark, toggleTheme }),
    [dark, setDark, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
