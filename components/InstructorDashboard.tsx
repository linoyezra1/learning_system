'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { localeHeaders } from '@/lib/i18n/localeHeader';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function InstructorDashboard({ user }: { user: any }) {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [students, setStudents] = useState<any[]>([]);
  const [pendingQuestions, setPendingQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    const headers = { Authorization: `Bearer ${token}`, ...localeHeaders(locale) };

    fetch('/api/progress/all', { headers })
      .then((res) => res.json())
      .then((data) => setStudents(Array.isArray(data) ? data : []));

    fetch('/api/questions/all-questions?status=pending', { headers })
      .then((res) => res.json())
      .then((data) => {
        setPendingQuestions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router, locale]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  const filteredStudents = students.filter((s: any) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      (s.full_name && s.full_name.toLowerCase().includes(q)) ||
      (s.username && s.username.toLowerCase().includes(q)) ||
      (s.phone && s.phone.toLowerCase().includes(q)) ||
      (s.course_group_id && s.course_group_id.toLowerCase().includes(q))
    );
  });

  if (loading) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{t('instructor.panelTitle')}</h1>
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
        {pendingQuestions.length > 0 && (
          <div className="card" style={{ border: '2px solid var(--warning)' }}>
            <h2 style={{ color: 'var(--warning)' }}>
              {t('instructor.pendingQuestions', { count: pendingQuestions.length })}
            </h2>
            <div style={{ marginTop: '1rem' }}>
              {pendingQuestions.slice(0, 5).map((q: any) => (
                <div
                  key={q.id}
                  style={{
                    padding: '1rem',
                    background: '#fff3e0',
                    borderRadius: '8px',
                    marginBottom: '0.5rem',
                  }}
                >
                  <div style={{ fontWeight: 'bold' }}>{q.student_name}</div>
                  <div>{q.question}</div>
                  {q.slide_title && (
                    <div style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
                      {t('instructor.slideLabel', { title: q.slide_title })}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/questions" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                {t('instructor.viewAllQuestions')}
              </Link>
            </div>
          </div>
        )}

        <div className="card">
          <h2>{t('instructor.studentsList', { count: students.length })}</h2>
          <input
            type="text"
            placeholder={t('instructor.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              border: '2px solid var(--border-color)',
              borderRadius: '8px',
              marginTop: '1rem',
            }}
          />
          <div className="table-wrap" style={{ marginTop: '1rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--brand-cream)', borderBottom: '2px solid var(--brand-deep)' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'start' }}>{t('instructor.fullName')}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'start' }}>{t('instructor.username')}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'start' }}>{t('instructor.courseId')}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>{t('instructor.completionPercent')}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>{t('instructor.slides')}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>{t('instructor.time')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--muted)' }}>
                      {searchQuery.trim() ? t('common.noResults') : t('instructor.noStudents')}
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student: any) => {
                    const completion =
                      student.total_slides > 0
                        ? ((student.completed_slides / student.total_slides) * 100).toFixed(1)
                        : 0;

                    return (
                      <tr key={student.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '0.75rem' }}>{student.full_name}</td>
                        <td style={{ padding: '0.75rem' }}>{student.username}</td>
                        <td style={{ padding: '0.75rem' }}>{student.course_group_id ?? ''}</td>
                        <td style={{ padding: '0.75rem', textAlign: 'center', fontWeight: 'bold' }}>
                          {completion}%
                        </td>
                        <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                          {student.completed_slides || 0} / {student.total_slides || 0}
                        </td>
                        <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                          {Math.floor((student.total_time_spent || 0) / 60)} {t('common.minShort')}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h2>{t('instructor.moreActions')}</h2>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <Link href="/questions" className="btn btn-secondary">
              {t('instructor.allStudentQuestions')}
            </Link>
            <Link href="/manage-users" className="btn btn-secondary">
              {t('instructor.manageUsersExcel')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
