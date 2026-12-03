'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage, dateLocaleFor } from '@/lib/i18n/LanguageContext';
import { localeHeaders } from '@/lib/i18n/localeHeader';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function QuestionsPage() {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingQuestionId, setEditingQuestionId] = useState<number | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
        if (data.user) {
          setUser(data.user);
          loadQuestions(data.user.role, token);
        } else {
          router.push('/');
        }
      })
      .catch(() => router.push('/'));
  }, [router, locale]);

  const loadQuestions = (role: string, token: string) => {
    const headers = { Authorization: `Bearer ${token}`, ...localeHeaders(locale) };
    if (role === 'instructor' || role === 'admin') {
      fetch('/api/questions/all-questions', { headers })
        .then((res) => res.json())
        .then((data) => {
          setQuestions(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      fetch('/api/questions/my-questions', { headers })
        .then((res) => res.json())
        .then((data) => {
          setQuestions(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  };

  const handleAnswerSubmit = async (questionId: number) => {
    if (!answerText.trim()) {
      alert(t('questions.enterAnswer'));
      return;
    }

    setSubmitting(true);
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`/api/questions/${questionId}/answer-instructor`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answer: answerText }),
      });

      const data = await response.json();

      if (response.ok) {
        loadQuestions(user!.role, token!);
        setEditingQuestionId(null);
        setAnswerText('');
      } else {
        alert(data.error || t('questions.saveAnswerError'));
      }
    } catch (error) {
      alert(t('common.serverError'));
    } finally {
      setSubmitting(false);
    }
  };

  const isInstructor = user?.role === 'instructor' || user?.role === 'admin';
  const dateLocale = dateLocaleFor(locale);

  if (loading) {
    return <div className="loading">{t('quiz.loading')}</div>;
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <h1>{isInstructor ? t('questions.studentQuestions') : t('questions.myQuestions')}</h1>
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
            <div key={q.id} className="card" style={{ marginBottom: '1.5rem' }}>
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
                <div style={{ flex: 1 }}>
                  {isInstructor && (
                    <div style={{ marginBottom: '0.5rem' }}>
                      <strong>{t('questions.student')}: </strong>
                      {q.student_name || q.full_name || q.username}
                    </div>
                  )}
                  <h3 style={{ margin: '0.5rem 0' }}>{t('questions.questionLabel')}</h3>
                  <p style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>{q.question}</p>
                </div>
                <div>
                  {q.status === 'pending' ? (
                    <span
                      style={{
                        padding: '0.5rem 1rem',
                        background: '#fff3e0',
                        borderRadius: '8px',
                        color: 'var(--warning)',
                        fontWeight: 'bold',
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
                        fontWeight: 'bold',
                      }}
                    >
                      {t('questions.answered')}
                    </span>
                  )}
                </div>
              </div>

              {q.slide_title && (
                <div
                  style={{
                    color: 'var(--muted)',
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    background: '#f5f5f5',
                    borderRadius: '8px',
                  }}
                >
                  <strong>{t('questions.topic')} </strong>
                  {q.module_title || ''} {q.slide_title && `- ${q.slide_title}`}
                </div>
              )}

              <div style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                {t('questions.sentAt')} {new Date(q.created_at).toLocaleString(dateLocale)}
              </div>

              {q.answer ? (
                <div
                  style={{
                    marginTop: '1.5rem',
                    padding: '1.5rem',
                    background: 'var(--brand-cream)',
                    borderRadius: '8px',
                    border: '2px solid var(--brand-deep)',
                  }}
                >
                  <h4 style={{ marginBottom: '0.5rem', color: 'var(--brand-deep)' }}>
                    {isInstructor ? t('questions.yourAnswer') : t('questions.instructorAnswer')}
                  </h4>
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>{q.answer}</p>
                  {q.answered_at && (
                    <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
                      {t('questions.answeredAt')} {new Date(q.answered_at).toLocaleString(dateLocale)}
                    </p>
                  )}
                </div>
              ) : (
                isInstructor && (
                  <div style={{ marginTop: '1.5rem' }}>
                    {editingQuestionId === q.id ? (
                      <div
                        style={{
                          padding: '1.5rem',
                          background: '#f9f9f9',
                          borderRadius: '8px',
                          border: '2px solid var(--brand-deep)',
                        }}
                      >
                        <h4 style={{ marginBottom: '1rem' }}>{t('questions.answer')}:</h4>
                        <textarea
                          value={answerText}
                          onChange={(e) => setAnswerText(e.target.value)}
                          rows={6}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '2px solid var(--border-color)',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            resize: 'vertical',
                          }}
                          placeholder={t('questions.answerPlaceholder')}
                        />
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                          <button
                            onClick={() => handleAnswerSubmit(q.id)}
                            disabled={submitting || !answerText.trim()}
                            className="btn btn-primary"
                          >
                            {submitting ? t('questions.sending') : t('questions.submitAnswer')}
                          </button>
                          <button
                            onClick={() => {
                              setEditingQuestionId(null);
                              setAnswerText('');
                            }}
                            disabled={submitting}
                            className="btn btn-secondary"
                          >
                            {t('common.cancel')}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingQuestionId(q.id);
                          setAnswerText('');
                        }}
                        className="btn btn-primary"
                      >
                        {t('questions.addAnswer')}
                      </button>
                    )}
                  </div>
                )
              )}

              {!isInstructor && !q.answer && (
                <div
                  style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    background: '#fff3e0',
                    borderRadius: '8px',
                    textAlign: 'center',
                  }}
                >
                  <p style={{ margin: 0, color: 'var(--muted)' }}>{t('questions.waitingInstructor')}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="card">
            <p>
              {isInstructor ? t('questions.noQuestionsInstructor') : t('questions.noQuestionsStudent')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
