import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { AudienceMode } from '../../types';
import {
  AudienceContext,
  resolveInitialAudience,
  type AudienceContextValue,
} from './audienceContext';

export function AudienceProvider({ children }: { children: ReactNode }) {
  const [audience, setAudienceState] = useState<AudienceMode>(() =>
    resolveInitialAudience(window.location.hash, window.location.search),
  );

  const setAudience = useCallback((nextAudience: AudienceMode) => {
    setAudienceState(nextAudience);
    try {
      localStorage.setItem('audience', nextAudience);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleAudience = useCallback(() => {
    setAudience(audience === 'companies' ? 'freelance' : 'companies');
  }, [audience, setAudience]);

  const value = useMemo<AudienceContextValue>(
    () => ({ audience, setAudience, toggleAudience }),
    [audience, setAudience, toggleAudience],
  );

  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}
