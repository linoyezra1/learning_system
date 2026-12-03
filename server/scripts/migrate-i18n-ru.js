/**
 * CLI: Adds RU columns (if missing) and FORCE-UPDATES Russian translations
 * from server/data/ru-course-content.js
 *
 * Usage: npm run migrate-i18n-ru
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { Pool } = require('pg');
const { seedI18nRu } = require('./seed-i18n-ru-core');

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set.');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function ensureColumns() {
  const alters = [
    'ALTER TABLE courses ADD COLUMN IF NOT EXISTS title_ru VARCHAR(500)',
    'ALTER TABLE courses ADD COLUMN IF NOT EXISTS description_ru TEXT',
    'ALTER TABLE modules ADD COLUMN IF NOT EXISTS title_ru VARCHAR(500)',
    'ALTER TABLE slides ADD COLUMN IF NOT EXISTS title_ru VARCHAR(500)',
    'ALTER TABLE slides ADD COLUMN IF NOT EXISTS content_ru TEXT',
    'ALTER TABLE practice_questions ADD COLUMN IF NOT EXISTS question_ru TEXT',
    'ALTER TABLE practice_questions ADD COLUMN IF NOT EXISTS options_ru TEXT',
    'ALTER TABLE practice_questions ADD COLUMN IF NOT EXISTS explanation_ru TEXT',
  ];
  for (const sql of alters) {
    try {
      await pool.query(sql);
      console.log('✓', sql);
    } catch (e) {
      console.warn('ALTER skipped/failed:', sql, e.message);
    }
  }
}

async function migrate() {
  console.log('Starting i18n RU migration (FORCE UPDATE)...');
  await pool.query('SELECT 1');
  await ensureColumns();
  const summary = await seedI18nRu(pool);
  console.log('=== Migration summary ===');
  console.log(`Modules:   ${summary.moduleUpdated}/${summary.moduleTotal}`);
  console.log(`Slides:    ${summary.slideUpdated}/${summary.slideTotal}`);
  console.log(`Questions: ${summary.questionUpdated}/${summary.questionTotal}`);
  if (summary.unmatchedSlides.length) console.warn('Unmatched slides:', summary.unmatchedSlides);
  if (summary.unmatchedQuestions.length) console.warn('Unmatched questions:', summary.unmatchedQuestions);
  await pool.end();
  process.exit(0);
}

migrate().catch(async (err) => {
  console.error('Migration failed:', err);
  try { await pool.end(); } catch (_) {}
  process.exit(1);
});
