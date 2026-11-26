'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const DOWNLOAD_FILENAME = 'study-guide.pdf';
const DOWNLOAD_API = '/api/materials/download';

export default function MaterialsPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    setMaterials([
      {
        id: 1,
        titleKey: 'materials.fullHandbook',
        descKey: 'materials.fullHandbookDesc',
        type: 'pdf',
      },
    ]);
    setLoading(false);
  }, [router]);

  const handlePrint = async () => {
    try {
      const response = await fetch(DOWNLOAD_API);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
      } else {
        const errorData = await response.json();
        alert(errorData.error || t('materials.printError'));
      }
    } catch (error) {
      console.error('Print error:', error);
      alert(t('materials.printError'));
    }
  };

  if (loading) {
    return <div className="loading">{t('materials.loading')}</div>;
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{t('materials.title')}</h1>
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
          <h2>{t('materials.heading')}</h2>
          <p style={{ margin: '1rem 0', color: 'var(--muted)' }}>{t('materials.intro')}</p>

          <div style={{ marginTop: '1.5rem' }}>
            {materials.length > 0 ? (
              materials.map((material) => (
                <div
                  key={material.id}
                  style={{
                    padding: '1.5rem',
                    border: '2px solid var(--border-color)',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h3>{t(material.titleKey)}</h3>
                    <p style={{ margin: '0.5rem 0 0 0', color: 'var(--muted)' }}>
                      {t(material.descKey)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <a
                      href={DOWNLOAD_API}
                      download={DOWNLOAD_FILENAME}
                      className="btn btn-primary"
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      {t('materials.download')}
                    </a>
                    <button onClick={() => handlePrint()} className="btn btn-secondary">
                      {t('materials.print')}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>{t('materials.none')}</p>
            )}
          </div>
        </div>

        <div className="card">
          <h2>{t('materials.notes')}</h2>
          <ul style={{ marginTop: '1rem', paddingInlineStart: '1.5rem' }}>
            <li>{t('materials.note1')}</li>
            <li>{t('materials.note2')}</li>
            <li>{t('materials.note3')}</li>
            <li>{t('materials.note4')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
