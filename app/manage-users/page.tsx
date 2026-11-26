'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function ManageUsersPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [addingUser, setAddingUser] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [addUserForm, setAddUserForm] = useState({
    username: '',
    password: '',
    fullName: '',
    role: 'student',
    course_group_id: '',
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    fetch('/api/auth/verify', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user && (data.user.role === 'instructor' || data.user.role === 'admin')) {
          setUser(data.user);
          setLoading(false);
        } else {
          router.push('/dashboard');
        }
      })
      .catch(() => router.push('/'));
  }, [router]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setMessage({ type: 'error', text: t('common.error') });
      return;
    }

    setUploading(true);
    setMessage(null);

    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/users/update-from-excel', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `updated ${data.results.updated}, created ${data.results.created}, total ${data.results.total}`,
        });
      } else {
        setMessage({ type: 'error', text: data.error || t('errors.generic') });
      }
    } catch (error) {
      setMessage({ type: 'error', text: t('common.serverError') });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSyncFromFile = async () => {
    setSyncing(true);
    setMessage(null);

    const token = localStorage.getItem('token');

    try {
      const response = await fetch('/api/users/sync-from-excel', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `updated ${data.results.updated}, created ${data.results.created}, total ${data.results.total}`,
        });
      } else {
        setMessage({ type: 'error', text: data.error || t('errors.generic') });
      }
    } catch (error) {
      setMessage({ type: 'error', text: t('common.serverError') });
    } finally {
      setSyncing(false);
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addUserForm.username.trim() || !addUserForm.password.trim() || !addUserForm.fullName.trim()) {
      setMessage({ type: 'error', text: t('manageUsers.fillRequired') });
      return;
    }
    setAddingUser(true);
    setMessage(null);
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: addUserForm.username.trim(),
          password: addUserForm.password.trim(),
          fullName: addUserForm.fullName.trim(),
          role: addUserForm.role || 'student',
          course_group_id: addUserForm.course_group_id.trim() || undefined,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage({ type: 'success', text: t('manageUsers.createdSuccess') });
        setAddUserForm({ username: '', password: '', fullName: '', role: 'student', course_group_id: '' });
      } else {
        setMessage({ type: 'error', text: data.error || t('errors.generic') });
      }
    } catch {
      setMessage({ type: 'error', text: t('common.serverError') });
    } finally {
      setAddingUser(false);
    }
  };

  if (loading) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{t('manageUsers.title')}</h1>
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
          <h2>{t('manageUsers.addUser')}</h2>
          <form onSubmit={handleAddUser} style={{ marginTop: '1rem', maxWidth: '400px' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>{t('manageUsers.username')}</label>
              <input
                type="text"
                value={addUserForm.username}
                onChange={(e) => setAddUserForm((p) => ({ ...p, username: e.target.value }))}
                required
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>{t('manageUsers.password')}</label>
              <input
                type="password"
                value={addUserForm.password}
                onChange={(e) => setAddUserForm((p) => ({ ...p, password: e.target.value }))}
                required
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>{t('manageUsers.fullName')}</label>
              <input
                type="text"
                value={addUserForm.fullName}
                onChange={(e) => setAddUserForm((p) => ({ ...p, fullName: e.target.value }))}
                required
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>{t('manageUsers.courseId')}</label>
              <input
                type="text"
                value={addUserForm.course_group_id}
                onChange={(e) => setAddUserForm((p) => ({ ...p, course_group_id: e.target.value }))}
                style={{ width: '100%', padding: '0.5rem' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>{t('manageUsers.role')}</label>
              <select
                value={addUserForm.role}
                onChange={(e) => setAddUserForm((p) => ({ ...p, role: e.target.value }))}
                style={{ width: '100%', padding: '0.5rem' }}
              >
                <option value="student">student</option>
                <option value="instructor">instructor</option>
                <option value="admin">admin</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={addingUser}>
              {addingUser ? t('manageUsers.adding') : t('manageUsers.addButton')}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
          <h2>{t('manageUsers.excelUpdate')}</h2>
          <p style={{ margin: '1rem 0', color: 'var(--muted)' }}>{t('manageUsers.excelIntro')}</p>

          <div style={{ marginTop: '1.5rem' }}>
            <h3>{t('manageUsers.option1')}</h3>
            <div style={{ marginTop: '1rem', padding: '1.5rem', background: '#f9f9f9', borderRadius: '8px' }}>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileUpload}
                disabled={uploading}
                style={{ marginBottom: '1rem' }}
              />
              {uploading && <p style={{ color: 'var(--muted)' }}>{t('manageUsers.updating')}</p>}
            </div>

            <h3 style={{ marginTop: '2rem' }}>{t('manageUsers.option2')}</h3>
            <button
              onClick={handleSyncFromFile}
              disabled={syncing}
              className="btn btn-primary"
              style={{ marginTop: '1rem' }}
            >
              {syncing ? t('manageUsers.syncing') : t('manageUsers.syncFromFile')}
            </button>
          </div>

          {message && (
            <div
              style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: message.type === 'success' ? '#e8f5e9' : '#ffebee',
                borderRadius: '8px',
                border: `2px solid ${message.type === 'success' ? 'var(--success)' : 'var(--error)'}`,
                whiteSpace: 'pre-line',
              }}
            >
              <strong>{message.type === 'success' ? t('common.success') : t('common.error')}</strong>
              <div style={{ marginTop: '0.5rem' }}>{message.text}</div>
            </div>
          )}
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
          <h2>{t('manageUsers.instructions')}</h2>
          <ul style={{ marginTop: '1rem', paddingInlineStart: '1.5rem', lineHeight: '2' }}>
            <li>
              Required: <code>username</code>, <code>password</code>. Optional: <code>full_name</code>,{' '}
              <code>role</code>, <code>course_group_id</code>
            </li>
          </ul>
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
          <h2>{t('manageUsers.example')}</h2>
          <div style={{ marginTop: '1rem', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
              <thead>
                <tr style={{ background: 'var(--brand-cream)' }}>
                  <th style={{ padding: '0.75rem', border: '1px solid var(--border-color)', textAlign: 'start' }}>
                    username
                  </th>
                  <th style={{ padding: '0.75rem', border: '1px solid var(--border-color)', textAlign: 'start' }}>
                    password
                  </th>
                  <th style={{ padding: '0.75rem', border: '1px solid var(--border-color)', textAlign: 'start' }}>
                    course_group_id
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.75rem', border: '1px solid var(--border-color)' }}>admin</td>
                  <td style={{ padding: '0.75rem', border: '1px solid var(--border-color)' }}>admin123</td>
                  <td style={{ padding: '0.75rem', border: '1px solid var(--border-color)' }}></td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem', border: '1px solid var(--border-color)' }}>student1</td>
                  <td style={{ padding: '0.75rem', border: '1px solid var(--border-color)' }}>student123</td>
                  <td style={{ padding: '0.75rem', border: '1px solid var(--border-color)' }}>GROUP-A</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
