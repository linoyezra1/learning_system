import type { Locale } from './LanguageContext';

export const LOCALE_STORAGE_KEY = 'lms_locale';
export const LOCALE_HEADER = 'X-Locale';

export function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'he';
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'ru' || saved === 'he') return saved;
    return 'he';
  } catch {
    return 'he';
  }
}

/** Headers to send on API calls so the backend can localize dynamic content */
export function localeHeaders(locale?: Locale): Record<string, string> {
  const lang = locale || readStoredLocale();
  return { [LOCALE_HEADER]: lang };
}
