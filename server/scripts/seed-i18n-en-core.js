/**
 * Shared EN seeding logic (used by CLI migrate + server startup).
 * Force-updates *_en columns from server/data/en-course-content.js
 *
 * @param {object} runner - { query(sql, params) => Promise<{rows}> } compatible with pg Pool
 */
const content = require('../data/en-course-content');

async function seedI18nEn(runner) {
  const query = async (sql, params = []) => {
    const res = await runner.query(sql, params);
    return res;
  };

  // Course
  await query(
    `UPDATE courses SET title_en = $1, description_en = $2 WHERE id = 1`,
    [content.course.title, content.course.description]
  );

  // Modules
  const modulesRes = await query('SELECT id, title FROM modules WHERE course_id = 1');
  const modules = modulesRes.rows || [];
  let moduleUpdated = 0;
  const unmatchedModules = [];
  for (const m of modules) {
    const en = content.modules[m.title];
    if (en) {
      await query('UPDATE modules SET title_en = $1 WHERE id = $2', [en, m.id]);
      moduleUpdated++;
    } else {
      unmatchedModules.push(m.title);
    }
  }

  // Slides
  const slidesRes = await query(
    `SELECT s.id, s.title FROM slides s
     JOIN modules m ON s.module_id = m.id
     WHERE m.course_id = 1`
  );
  const slides = slidesRes.rows || [];
  let slideUpdated = 0;
  const unmatchedSlides = [];
  for (const s of slides) {
    const map = content.slides[s.title];
    if (map) {
      await query('UPDATE slides SET title_en = $1, content_en = $2 WHERE id = $3', [
        map.title,
        map.content,
        s.id,
      ]);
      slideUpdated++;
    } else {
      unmatchedSlides.push(s.title);
    }
  }

  // Questions
  const questionsRes = await query('SELECT id, question FROM practice_questions');
  const questions = questionsRes.rows || [];
  let questionUpdated = 0;
  const unmatchedQuestions = [];
  for (const q of questions) {
    const map = content.questions[q.question];
    if (map) {
      await query(
        'UPDATE practice_questions SET question_en = $1, options_en = $2, explanation_en = $3 WHERE id = $4',
        [map.question, JSON.stringify(map.options), map.explanation, q.id]
      );
      questionUpdated++;
    } else {
      unmatchedQuestions.push(q.question);
    }
  }

  return {
    moduleUpdated,
    moduleTotal: modules.length,
    slideUpdated,
    slideTotal: slides.length,
    questionUpdated,
    questionTotal: questions.length,
    unmatchedModules,
    unmatchedSlides,
    unmatchedQuestions,
  };
}

module.exports = { seedI18nEn };
