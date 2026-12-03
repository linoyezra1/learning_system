'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage, pickLocalized } from '@/lib/i18n/LanguageContext';
import { localeHeaders } from '@/lib/i18n/localeHeader';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function StudentDashboard({ user }: { user: any }) {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [progress, setProgress] = useState<any>(null);
  const [detailedProgress, setDetailedProgress] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    const headers = { Authorization: `Bearer ${token}`, ...localeHeaders(locale) };

    fetch('/api/progress/my-progress', { headers })
      .then((res) => res.json())
      .then((data) => setProgress(data));

    fetch('/api/progress/my-progress/detailed', { headers })
      .then((res) => res.json())
      .then((data) => {
        setDetailedProgress(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router, locale]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  const completionPercentage =
    progress && progress.total_slides > 0
      ? ((progress.completed_slides / progress.total_slides) * 100).toFixed(1)
      : 0;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{t('student.panelTitle')}</h1>
          <div className="header-actions">
            <LanguageSwitcher compact />
            <span className="header-greeting">{t('common.hello', { name: user.fullName })}</span>
            <button onClick={handleLogout} className="btn btn-secondary">
              {t('common.logout')}
            </button>
          </div>
        </div>
      </header>

      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="card">
          <h2>{t('student.progressSummary')}</h2>
          {progress ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginTop: '1.5rem',
              }}
            >
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-deep)' }}>
                  {completionPercentage}%
                </div>
                <div style={{ color: 'var(--muted)' }}>{t('student.completionPercent')}</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-deep)' }}>
                  {progress.completed_slides} / {progress.total_slides}
                </div>
                <div style={{ color: 'var(--muted)' }}>{t('student.slidesCompleted')}</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--brand-deep)' }}>
                  {Math.floor((progress.total_time_spent || 0) / 60)}
                </div>
                <div style={{ color: 'var(--muted)' }}>{t('student.minutesLearned')}</div>
              </div>
            </div>
          ) : (
            <p>{t('student.noProgressYet')}</p>
          )}
        </div>

        <div className="card">
          <h2>{t('student.myCourse')}</h2>
          <p style={{ margin: '1rem 0' }}>{t('student.continueLearning')}</p>
          <Link href="/course/1" className="btn btn-primary">
            {t('student.startContinue')}
          </Link>
        </div>

        {detailedProgress.length > 0 && (
          <div className="card">
            <h2>{t('student.progressByTopics')}</h2>
            <div style={{ marginTop: '1.5rem' }}>
              {detailedProgress.map((module: any) => {
                const moduleCompletion =
                  module.total_slides > 0
                    ? ((module.completed_slides / module.total_slides) * 100).toFixed(1)
                    : 0;

                return (
                  <div
                    key={module.module_id}
                    style={{
                      marginBottom: '1.5rem',
                      paddingBottom: '1.5rem',
                      borderBottom: '1px solid var(--border-color)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <h3>
                        {pickLocalized(
                          locale,
                          module.module_title_he || module.module_title,
                          module.module_title_en,
                          module.module_title_ru
                        )}
                      </h3>
                      <span style={{ fontWeight: 'bold', color: 'var(--brand-deep)' }}>
                        {moduleCompletion}%
                      </span>
                    </div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
                      {t('student.slidesOfCompleted', {
                        completed: module.completed_slides,
                        total: module.total_slides,
                      })}
                      {module.time_spent
                        ? ` • ${Math.floor(module.time_spent / 60)} ${t('common.minutes')}`
                        : ''}
                    </div>
                    <div
                      style={{
                        marginTop: '0.5rem',
                        height: '8px',
                        background: '#e0e0e0',
                        borderRadius: '4px',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${moduleCompletion}%`,
                          background: 'var(--brand-deep)',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="card">
          <h2>{t('student.moreActions')}</h2>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <Link href="/questions" className="btn btn-secondary">
              {t('student.myQuestionsToInstructor')}
            </Link>
            <Link href="/materials" className="btn btn-secondary">
              {t('student.downloadMaterials')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
