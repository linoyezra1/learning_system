'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import he from '@/locales/he.json';
import en from '@/locales/en.json';
import ru from '@/locales/ru.json';

export type Locale = 'he' | 'en' | 'ru';

export const LOCALES: Locale[] = ['he', 'en', 'ru'];

type Messages = typeof he;

const catalogs: Record<Locale, Messages> = { he, en, ru };

const STORAGE_KEY = 'lms_locale'; // keep in sync with lib/i18n/localeHeader.ts

type LanguageContextValue = {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getByPath(obj: unknown, path: string): string | undefined {
  const parts = path.split('.');
  let cur: any = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[p];
  }
  return typeof cur === 'string' ? cur : undefined;
}

function interpolate(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) =>
    vars[name] != null ? String(vars[name]) : `{{${name}}}`
  );
}

function isLocale(value: string | null | undefined): value is Locale {
  return value === 'he' || value === 'en' || value === 'ru';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('he');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLocale(saved)) {
        setLocaleState(saved);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const dir = locale === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = locale === 'he' ? 'he' : locale === 'ru' ? 'ru' : 'en';
    document.documentElement.dir = dir;
    document.body.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
      document.cookie = `lms_locale=${locale};path=/;max-age=31536000;SameSite=Lax`;
    } catch {
      /* ignore */
    }
  }, [locale, ready]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const fromActive = getByPath(catalogs[locale], key);
      const fromFallback = getByPath(catalogs.he, key);
      const raw = fromActive ?? fromFallback ?? key;
      return interpolate(raw, vars);
    },
    [locale]
  );

  const value = useMemo(
    () => ({
      locale,
      dir: (locale === 'he' ? 'rtl' : 'ltr') as 'rtl' | 'ltr',
      setLocale,
      t,
    }),
    [locale, setLocale, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

/** Localized field helper: HE primary, EN/RU optional with fallback to Hebrew */
export function pickLocalized(
  locale: Locale,
  heValue: string | null | undefined,
  enValue?: string | null | undefined,
  ruValue?: string | null | undefined
): string {
  if (locale === 'en' && enValue && String(enValue).trim()) {
    return String(enValue);
  }
  if (locale === 'ru' && ruValue && String(ruValue).trim()) {
    return String(ruValue);
  }
  return heValue != null ? String(heValue) : '';
}

export function dateLocaleFor(locale: Locale): string {
  if (locale === 'en') return 'en-US';
  if (locale === 'ru') return 'ru-RU';
  return 'he-IL';
}
