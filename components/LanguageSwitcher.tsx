'use client';

import { useLanguage, type Locale } from '@/lib/i18n/LanguageContext';

const OPTIONS: { value: Locale; labelKey: string }[] = [
  { value: 'he', labelKey: 'common.hebrew' },
  { value: 'en', labelKey: 'common.english' },
  { value: 'ru', labelKey: 'common.russian' },
];

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <label
      className="lang-switcher"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        border: '2px solid var(--border-color)',
        borderRadius: '10px',
        padding: compact ? '0.15rem 0.35rem' : '0.25rem 0.5rem',
        background: 'white',
        minHeight: compact ? 36 : 40,
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '0.95rem', lineHeight: 1 }}>
        🌐
      </span>
      <select
        aria-label={t('common.language')}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        style={{
          border: 'none',
          background: 'transparent',
          color: 'var(--brand-deep)',
          fontWeight: 700,
          fontSize: compact ? '0.85rem' : '0.9rem',
          cursor: 'pointer',
          outline: 'none',
          minHeight: compact ? 28 : 32,
          paddingInlineEnd: '0.15rem',
        }}
      >
        {OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {t(opt.labelKey)}
          </option>
        ))}
      </select>
    </label>
  );
}
