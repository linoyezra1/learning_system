'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function AskQuestion({ slideId, fab = false }: { slideId: number; fab?: boolean }) {
  const { t } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageOk, setMessageOk] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('/api/questions/ask', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slideId, question }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(t('askInstructor.sentSuccess'));
        setMessageOk(true);
        setQuestion('');
        setShowForm(false);
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(data.error || t('askInstructor.sendError'));
        setMessageOk(false);
      }
    } catch (err) {
      setMessage(t('common.serverError'));
      setMessageOk(false);
    } finally {
      setLoading(false);
    }
  };

  const form = (
    <form onSubmit={handleSubmit} className="chat-composer">
      <label style={{ display: 'block', fontWeight: 500 }}>{t('askInstructor.label')}</label>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        required
        rows={4}
        placeholder={t('askInstructor.placeholder')}
        style={{ fontSize: 16 }}
      />
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? t('askInstructor.sending') : t('askInstructor.send')}
        </button>
        <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">
          {t('common.cancel')}
        </button>
      </div>
    </form>
  );

  if (fab) {
    return (
      <>
        <button
          type="button"
          className="fab-chat"
          aria-label={t('askInstructor.button')}
          onClick={() => setShowForm(true)}
        >
          {t('askInstructor.fab')}
        </button>
        {message && !showForm && (
          <div
            className="fab-chat"
            style={{
              bottom: 'calc(var(--sticky-nav-height) + var(--safe-bottom) + 4.5rem)',
              width: 'auto',
              borderRadius: 12,
              padding: '0.5rem 0.75rem',
            }}
          >
            {message}
          </div>
        )}
        {showForm && (
          <>
            <div className="sheet-backdrop" onClick={() => setShowForm(false)} />
            <div className="bottom-sheet" role="dialog" aria-label={t('askInstructor.title')}>
              <div className="sheet-handle" />
              <h3 style={{ marginBottom: '0.75rem' }}>{t('askInstructor.title')}</h3>
              {message && <div className={messageOk ? 'success' : 'error'}>{message}</div>}
              {form}
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <div>
      <button onClick={() => setShowForm(!showForm)} className="btn btn-secondary">
        {t('askInstructor.button')}
      </button>

      {message && (
        <div className={messageOk ? 'success' : 'error'} style={{ marginTop: '0.5rem' }}>
          {message}
        </div>
      )}

      {showForm && (
        <div
          style={{
            marginTop: '1rem',
            padding: '1rem',
            background: 'white',
            borderRadius: '8px',
            border: '2px solid var(--brand-deep)',
          }}
        >
          {form}
        </div>
      )}
    </div>
  );
}
