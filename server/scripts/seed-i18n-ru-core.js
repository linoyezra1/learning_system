/**
 * Shared RU seeding logic (used by CLI migrate + server startup).
 * Force-updates *_ru columns from server/data/ru-course-content.js
 */
const content = require('../data/ru-course-content');

async function seedI18nRu(runner) {
  const query = async (sql, params = []) => runner.query(sql, params);

  await query(
    `UPDATE courses SET title_ru = $1, description_ru = $2 WHERE id = 1`,
    [content.course.title, content.course.description]
  );

  const modulesRes = await query('SELECT id, title FROM modules WHERE course_id = 1');
  const modules = modulesRes.rows || [];
  let moduleUpdated = 0;
  const unmatchedModules = [];
  for (const m of modules) {
    const ru = content.modules[m.title];
    if (ru) {
      await query('UPDATE modules SET title_ru = $1 WHERE id = $2', [ru, m.id]);
      moduleUpdated++;
    } else {
      unmatchedModules.push(m.title);
    }
  }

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
      await query('UPDATE slides SET title_ru = $1, content_ru = $2 WHERE id = $3', [
        map.title,
        map.content,
        s.id,
      ]);
      slideUpdated++;
    } else {
      unmatchedSlides.push(s.title);
    }
  }

  const questionsRes = await query('SELECT id, question FROM practice_questions');
  const questions = questionsRes.rows || [];
  let questionUpdated = 0;
  const unmatchedQuestions = [];
  for (const q of questions) {
    const map = content.questions[q.question];
    if (map) {
      await query(
        'UPDATE practice_questions SET question_ru = $1, options_ru = $2, explanation_ru = $3 WHERE id = $4',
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

module.exports = { seedI18nRu };
