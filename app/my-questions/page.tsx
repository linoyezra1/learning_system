'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage, dateLocaleFor } from '@/lib/i18n/LanguageContext';
import { localeHeaders } from '@/lib/i18n/localeHeader';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function MyQuestionsPage() {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const dateLocale = dateLocaleFor(locale);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    fetch('/api/questions/my-questions', {
      headers: { Authorization: `Bearer ${token}`, ...localeHeaders(locale) },
    })
      .then((res) => res.json())
      .then((data) => {
        setQuestions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router, locale]);

  if (loading) {
    return <div className="loading">{t('quiz.loading')}</div>;
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{t('questions.myQuestions')}</h1>
          <div className="header-actions">
            <LanguageSwitcher compact />
            <button onClick={() => router.push('/dashboard')} className="btn btn-secondary">
              {t('common.back')}
            </button>
          </div>
        </div>
      </header>

      <div className="container" style={{ padding: '2rem 0' }}>
        {questions.length > 0 ? (
          questions.map((q) => (
            <div key={q.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  marginBottom: '1rem',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <h3>{t('questions.yourQuestion')}</h3>
                  <p style={{ marginTop: '0.5rem', fontSize: '1.1rem' }}>{q.question}</p>
                </div>
                <div>
                  {q.status === 'pending' ? (
                    <span
                      style={{
                        padding: '0.5rem 1rem',
                        background: '#fff3e0',
                        borderRadius: '8px',
                        color: 'var(--warning)',
                      }}
                    >
                      {t('questions.pending')}
                    </span>
                  ) : (
                    <span
                      style={{
                        padding: '0.5rem 1rem',
                        background: '#e8f5e9',
                        borderRadius: '8px',
                        color: 'var(--success)',
                      }}
                    >
                      {t('questions.answered')}
                    </span>
                  )}
                </div>
              </div>

              {q.slide_title && (
                <p style={{ color: 'var(--muted)', marginBottom: '0.5rem' }}>
                  {t('questions.topic')} {q.module_title} - {q.slide_title}
                </p>
              )}

              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                {t('questions.sentAt')} {new Date(q.created_at).toLocaleString(dateLocale)}
              </p>

              {q.answer && (
                <div
                  style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    background: 'var(--brand-cream)',
                    borderRadius: '8px',
                  }}
                >
                  <h4 style={{ marginBottom: '0.5rem' }}>{t('questions.instructorAnswer')}</h4>
                  <p>{q.answer}</p>
                  {q.answered_at && (
                    <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
                      {t('questions.answeredAt')} {new Date(q.answered_at).toLocaleString(dateLocale)}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="card">
            <p>{t('questions.noQuestionsStudent')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
