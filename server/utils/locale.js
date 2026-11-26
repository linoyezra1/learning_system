/**
 * Locale helpers for bilingual course content (HE primary, EN optional with fallback).
 */

function getLocale(req) {
  const raw =
    (req.headers && (req.headers['x-locale'] || req.headers['X-Locale'])) ||
    (req.query && req.query.lang) ||
    'he';
  return String(raw).toLowerCase() === 'en' ? 'en' : 'he';
}

function pick(locale, heValue, enValue) {
  if (locale === 'en' && enValue != null && String(enValue).trim() !== '') {
    return enValue;
  }
  return heValue != null ? heValue : '';
}

function localizeCourse(row, locale) {
  if (!row) return row;
  return {
    ...row,
    title: pick(locale, row.title, row.title_en),
    description: pick(locale, row.description, row.description_en),
  };
}

function localizeModule(row, locale) {
  if (!row) return row;
  return {
    ...row,
    title: pick(locale, row.title, row.title_en),
  };
}

function localizeSlide(row, locale) {
  if (!row) return row;
  return {
    ...row,
    title: pick(locale, row.title, row.title_en),
    content: pick(locale, row.content, row.content_en),
  };
}

function localizeQuestion(row, locale) {
  if (!row) return row;
  let options = row.options;
  if (locale === 'en' && row.options_en && String(row.options_en).trim()) {
    options = row.options_en;
  }
  return {
    ...row,
    question: pick(locale, row.question, row.question_en),
    options,
    explanation: pick(locale, row.explanation, row.explanation_en),
  };
}

module.exports = {
  getLocale,
  pick,
  localizeCourse,
  localizeModule,
  localizeSlide,
  localizeQuestion,
};
