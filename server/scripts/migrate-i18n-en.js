/**
 * CLI: Adds EN columns (if missing) and FORCE-UPDATES English translations
 * from server/data/en-course-content.js
 *
 * Usage:
 *   npm run migrate-i18n-en
 *   (requires DATABASE_URL in .env)
 *
 * Note: The same seed also runs automatically on server startup.
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { Pool } = require('pg');
const { seedI18nEn } = require('./seed-i18n-en-core');

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Set it in .env or your environment.');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function ensureColumns() {
  const alters = [
    'ALTER TABLE courses ADD COLUMN IF NOT EXISTS title_en VARCHAR(500)',
    'ALTER TABLE courses ADD COLUMN IF NOT EXISTS description_en TEXT',
    'ALTER TABLE modules ADD COLUMN IF NOT EXISTS title_en VARCHAR(500)',
    'ALTER TABLE slides ADD COLUMN IF NOT EXISTS title_en VARCHAR(500)',
    'ALTER TABLE slides ADD COLUMN IF NOT EXISTS content_en TEXT',
    'ALTER TABLE practice_questions ADD COLUMN IF NOT EXISTS question_en TEXT',
    'ALTER TABLE practice_questions ADD COLUMN IF NOT EXISTS options_en TEXT',
    'ALTER TABLE practice_questions ADD COLUMN IF NOT EXISTS explanation_en TEXT',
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

async function waitForDb(maxAttempts = 8) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await pool.query('SELECT 1 AS ok');
      console.log(`✓ Database reachable (attempt ${attempt})`);
      return;
    } catch (err) {
      console.warn(`DB connect attempt ${attempt}/${maxAttempts} failed: ${err.message}`);
      if (attempt === maxAttempts) throw err;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

async function migrate() {
  console.log('Starting i18n EN migration (FORCE UPDATE)...');
  await waitForDb();
  await ensureColumns();
  const summary = await seedI18nEn(pool);

  console.log('');
  console.log('=== Migration summary ===');
  console.log(`Modules updated:   ${summary.moduleUpdated}/${summary.moduleTotal}`);
  console.log(`Slides updated:    ${summary.slideUpdated}/${summary.slideTotal}`);
  console.log(`Questions updated: ${summary.questionUpdated}/${summary.questionTotal}`);
  if (summary.unmatchedModules.length) console.warn('Unmatched modules:', summary.unmatchedModules);
  if (summary.unmatchedSlides.length) console.warn('Unmatched slides:', summary.unmatchedSlides);
  if (summary.unmatchedQuestions.length) console.warn('Unmatched questions:', summary.unmatchedQuestions);
  console.log('Migration complete.');
  await pool.end();
  process.exit(0);
}

migrate().catch(async (err) => {
  console.error('Migration failed:', err);
  try {
    await pool.end();
  } catch (_) {}
  process.exit(1);
});
