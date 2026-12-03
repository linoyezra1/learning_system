'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getApiUrl } from '@/lib/api';
import { useLanguage, dateLocaleFor } from '@/lib/i18n/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function MyReportsPage() {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const dateLocale = dateLocaleFor(locale);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
      const apiUrl = getApiUrl();

      fetch(`${apiUrl}/api/reports/user/${userData.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          setReports(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [router]);

  const generateReport = async () => {
    if (!user) return;

    const token = localStorage.getItem('token');
    const apiUrl = getApiUrl();
    const response = await fetch(`${apiUrl}/api/reports/completion/${user.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.ok) {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report_${user.username}_${Date.now()}.pdf`;
      a.click();

      const reportsRes = await fetch(`${apiUrl}/api/reports/user/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const reportsData = await reportsRes.json();
      setReports(Array.isArray(reportsData) ? reportsData : []);
    } else {
      alert(t('reports.errorGenerate'));
    }
  };

  if (loading) {
    return <div className="loading">{t('reports.loading')}</div>;
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{t('reports.title')}</h1>
          <div className="header-actions">
            <LanguageSwitcher compact />
            <button onClick={() => router.push('/dashboard')} className="btn btn-secondary">
              {t('common.back')}
            </button>
          </div>
        </div>
      </header>

      <div className="container" style={{ padding: '2rem 0' }}>
        <div className="card">
          <h2>{t('reports.completionReports')}</h2>
          <p style={{ margin: '1rem 0', color: 'var(--muted)' }}>{t('reports.intro')}</p>

          <button onClick={generateReport} className="btn btn-primary" style={{ marginTop: '1rem' }}>
            {t('reports.generate')}
          </button>
        </div>

        {reports.length > 0 ? (
          <div style={{ marginTop: '1.5rem' }}>
            {reports.map((report) => (
              <div key={report.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h3>{t('reports.completionReport')}</h3>
                    <p style={{ color: 'var(--muted)', margin: '0.5rem 0' }}>
                      {t('reports.createdAt')} {new Date(report.generated_at).toLocaleString(dateLocale)}
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        const token = localStorage.getItem('token');
                        const apiUrl = getApiUrl();
                        fetch(`${apiUrl}/api/reports/completion/${user?.id}`, {
                          headers: { Authorization: `Bearer ${token}` },
                        })
                          .then((res) => res.blob())
                          .then((blob) => {
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `report_${user?.username}_${Date.now()}.pdf`;
                            a.click();
                          });
                      }}
                      className="btn btn-primary"
                    >
                      {t('reports.download')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ marginTop: '1.5rem' }}>
            <p>{t('common.noResults')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
