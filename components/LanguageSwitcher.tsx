'use client';

import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className="lang-switcher"
      role="group"
      aria-label={t('common.language')}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.25rem',
        border: '2px solid var(--border-color)',
        borderRadius: '10px',
        padding: '0.15rem',
        background: 'white',
      }}
    >
      <button
        type="button"
        onClick={() => setLocale('he')}
        aria-pressed={locale === 'he'}
        className="lang-btn"
        style={{
          minHeight: compact ? 36 : 40,
          minWidth: compact ? 40 : 48,
          padding: compact ? '0.25rem 0.5rem' : '0.35rem 0.65rem',
          borderRadius: 8,
          border: 'none',
          fontWeight: 700,
          fontSize: '0.85rem',
          cursor: 'pointer',
          background: locale === 'he' ? 'var(--brand-deep)' : 'transparent',
          color: locale === 'he' ? 'white' : 'var(--brand-deep)',
        }}
      >
        עב
      </button>
      <button
        type="button"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        className="lang-btn"
        style={{
          minHeight: compact ? 36 : 40,
          minWidth: compact ? 40 : 48,
          padding: compact ? '0.25rem 0.5rem' : '0.35rem 0.65rem',
          borderRadius: 8,
          border: 'none',
          fontWeight: 700,
          fontSize: '0.85rem',
          cursor: 'pointer',
          background: locale === 'en' ? 'var(--brand-deep)' : 'transparent',
          color: locale === 'en' ? 'white' : 'var(--brand-deep)',
        }}
      >
        EN
      </button>
    </div>
  );
}
