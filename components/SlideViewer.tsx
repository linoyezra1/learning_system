'use client';

import { useEffect, useState, useRef } from 'react';
import PracticeQuestions from './PracticeQuestions';
import AskQuestion from './AskQuestion';
import { useLanguage, pickLocalized } from '@/lib/i18n/LanguageContext';
import { localeHeaders } from '@/lib/i18n/localeHeader';

export default function SlideViewer({
  slide,
  slideIndex,
  totalSlides,
  moduleTitle,
  onComplete,
  canGoNext,
  onPrevious,
  hasPrevious,
}: {
  slide: any;
  slideIndex: number;
  totalSlides: number;
  moduleTitle?: string;
  onComplete: () => void;
  canGoNext: boolean;
  onPrevious: () => void;
  hasPrevious: boolean;
}) {
  const { t, locale } = useLanguage();
  const [timeSpent, setTimeSpent] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`/api/slides/${slide.id}/progress`, {
      headers: { Authorization: `Bearer ${token}`, ...localeHeaders(locale) },
    })
      .then((res) => res.json())
      .then((data) => {
        setTimeSpent(data.timeSpent || 0);
        setIsCompleted(data.completed || false);
      });

    startTimeRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      saveProgress();
    };
  }, [slide.id]);

  const saveProgress = async () => {
    const token = localStorage.getItem('token');
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);

    await fetch(`/api/slides/${slide.id}/progress`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        timeSpent: elapsed,
        completed: isCompleted,
      }),
    });
  };

  const handleComplete = async () => {
    const token = localStorage.getItem('token');
    const minTime = slide.min_reading_time || 30;

    if (timeSpent < minTime) {
      alert(
        t('slide.mustReadSeconds', {
          min: minTime,
          remaining: minTime - timeSpent,
        })
      );
      return;
    }

    await fetch(`/api/slides/${slide.id}/progress`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        timeSpent: timeSpent,
        completed: true,
      }),
    });

    setIsCompleted(true);
    onComplete();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
    // In RTL, swipe direction feel is mirrored; use physical left/right consistently
    if (dx > 0 && hasPrevious) {
      onPrevious();
    } else if (dx < 0 && remainingTime === 0) {
      handleComplete();
    }
  };

  const minTime = slide.min_reading_time || 30;
  const remainingTime = Math.max(0, minTime - timeSpent);
  const canAdvance = remainingTime === 0;
  const progressPct = totalSlides > 0 ? ((slideIndex + 1) / totalSlides) * 100 : 0;
  const slideTitle = pickLocalized(
    locale,
    slide.title_he || slide.title,
    slide.title_en,
    slide.title_ru
  );
  const slideContent = pickLocalized(
    locale,
    slide.content_he || slide.content,
    slide.content_en,
    slide.content_ru
  );

  const navButtons = (
    <>
      <button onClick={onPrevious} className="btn btn-secondary" disabled={!hasPrevious}>
        {t('slide.previous')}
      </button>
      <button onClick={() => setShowQuestions(!showQuestions)} className="btn btn-secondary">
        {showQuestions ? t('slide.hideQuestions') : t('slide.practice')}
      </button>
      <button onClick={handleComplete} className="btn btn-primary" disabled={!canAdvance}>
        {canGoNext ? t('slide.next') : t('slide.finish')}
      </button>
    </>
  );

  return (
    <div>
      <div className="card" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <h2 style={{ fontSize: 'clamp(1.1rem, 4vw, 1.6rem)' }}>{slideTitle}</h2>

        <div className="time-banner">
          <div className="time-banner-row">
            <div>
              <strong>{t('slide.readingTime')}:</strong>{' '}
              {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}
            </div>
            {remainingTime > 0 && (
              <div style={{ color: remainingTime <= 10 ? 'var(--error)' : 'var(--muted)' }}>
                {t('slide.secondsLeft', { seconds: remainingTime })}
              </div>
            )}
          </div>
        </div>

        <div className="slide-content" dangerouslySetInnerHTML={{ __html: slideContent }} />

        {slide.media_url && (
          <div style={{ marginTop: '1.5rem' }}>
            {slide.media_url.match(/\.(jpg|jpeg|png|gif)$/i) ? (
              <img src={slide.media_url} alt={slideTitle} />
            ) : slide.media_url.match(/\.(mp4|webm)$/i) ? (
              <video src={slide.media_url} controls style={{ width: '100%', borderRadius: '8px' }} />
            ) : (
              <iframe
                src={slide.media_url}
                style={{ width: '100%', minHeight: '280px', border: 'none', borderRadius: '8px' }}
              />
            )}
          </div>
        )}

        <div className="desktop-nav-row">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {hasPrevious && (
              <button onClick={onPrevious} className="btn btn-secondary">
                {t('slide.previous')}
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowQuestions(!showQuestions)}
              className="btn btn-secondary"
            >
              {showQuestions ? t('slide.hide') : t('slide.practiceQuestions')}
            </button>
            <span className="ask-inline">
              <AskQuestion slideId={slide.id} />
            </span>
            <button onClick={handleComplete} className="btn btn-primary" disabled={!canAdvance}>
              {canGoNext ? t('slide.next') : t('slide.finishTopic')}
            </button>
          </div>
        </div>
      </div>

      {showQuestions && (
        <div style={{ marginTop: '1rem' }}>
          <PracticeQuestions slideId={slide.id} />
        </div>
      )}

      <AskQuestion slideId={slide.id} fab />

      <nav className="sticky-nav" aria-label={t('slide.slideOf', { current: slideIndex + 1, total: totalSlides })}>
        <div className="sticky-meta">
          {t('slide.slideOf', { current: slideIndex + 1, total: totalSlides })}
          {moduleTitle ? ` · ${moduleTitle}` : ''}
        </div>
        <div className="progress-slim" style={{ marginBottom: '0.5rem' }}>
          <div style={{ width: `${progressPct}%` }} />
        </div>
        <div className="sticky-nav-row">{navButtons}</div>
      </nav>
    </div>
  );
}
