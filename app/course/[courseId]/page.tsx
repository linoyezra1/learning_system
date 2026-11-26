'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import CourseViewer from '@/components/CourseViewer';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { localeHeaders } from '@/lib/i18n/localeHeader';

export default function CoursePage() {
  const params = useParams();
  const router = useRouter();
  const { t, locale } = useLanguage();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }

    setLoading(true);
    fetch(`/api/courses/${params.courseId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        ...localeHeaders(locale),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          alert(data.error);
          router.push('/dashboard');
        } else {
          setCourse(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [params.courseId, router, locale]);

  if (loading) {
    return <div className="loading">{t('course.loadingCourse')}</div>;
  }

  if (!course) {
    return <div className="error">{t('course.courseNotFound')}</div>;
  }

  return <CourseViewer course={course} />;
}
