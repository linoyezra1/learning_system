/**
 * Locale helpers for multilingual course content (HE primary + EN/RU columns).
 */

function getLocale(req) {
  const raw =
    (req.headers && (req.headers['x-locale'] || req.headers['X-Locale'])) ||
    (req.query && req.query.lang) ||
    'he';
  const v = String(raw).toLowerCase();
  if (v === 'en' || v === 'ru') return v;
  return 'he';
}

function pick(locale, heValue, enValue, ruValue) {
  if (locale === 'en' && enValue != null && String(enValue).trim() !== '') {
    return enValue;
  }
  if (locale === 'ru' && ruValue != null && String(ruValue).trim() !== '') {
    return ruValue;
  }
  return heValue != null ? heValue : '';
}

function localizeCourse(row, locale) {
  if (!row) return row;
  return {
    ...row,
    title_he: row.title,
    description_he: row.description,
    title: pick(locale, row.title, row.title_en, row.title_ru),
    description: pick(locale, row.description, row.description_en, row.description_ru),
  };
}

function localizeModule(row, locale) {
  if (!row) return row;
  return {
    ...row,
    title_he: row.title,
    title: pick(locale, row.title, row.title_en, row.title_ru),
  };
}

function localizeSlide(row, locale) {
  if (!row) return row;
  return {
    ...row,
    title_he: row.title,
    content_he: row.content,
    title: pick(locale, row.title, row.title_en, row.title_ru),
    content: pick(locale, row.content, row.content_en, row.content_ru),
  };
}

function localizeQuestion(row, locale) {
  if (!row) return row;
  let options = row.options;
  if (locale === 'en' && row.options_en && String(row.options_en).trim()) {
    options = row.options_en;
  } else if (locale === 'ru' && row.options_ru && String(row.options_ru).trim()) {
    options = row.options_ru;
  }
  return {
    ...row,
    question_he: row.question,
    options_he: row.options,
    explanation_he: row.explanation,
    question: pick(locale, row.question, row.question_en, row.question_ru),
    options,
    explanation: pick(locale, row.explanation, row.explanation_en, row.explanation_ru),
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
