/**
 * Adds EN columns (if missing) and seeds English translations for course content.
 * Safe to re-run: updates title_en / content_en / question_en only where mapped.
 *
 * Usage:
 *   node server/scripts/migrate-i18n-en.js
 *   (requires DATABASE_URL in .env)
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const db = require('../config/database');

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Set it in .env or your environment.');
  process.exit(1);
}

function dbRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

function dbAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
}

const MODULE_EN = {
  'יסודות עזרה ראשונה': 'Foundations of First Aid',
  'הערכת מצב': 'Scene & Patient Assessment',
  'החייאה': 'CPR (Cardiopulmonary Resuscitation)',
  'מצבי חירום נשימתיים': 'Respiratory Emergencies',
  'מצבי חירום רפואיים': 'Medical Emergencies',
  'מצבי סביבה': 'Environmental Emergencies',
  'טראומה': 'Trauma',
};

const SLIDE_EN = {
  'מהי עזרה ראשונה?': {
    title: 'What is First Aid?',
    content: `<h2>What is First Aid?</h2>
<p>First aid is immediate care given to a person who is injured or suddenly ill, until professional medical help arrives.</p>
<ul>
<li><strong>Save life</strong> — provide care that can prevent death</li>
<li><strong>Prevent deterioration</strong> — stop the condition from worsening</li>
<li><strong>Provide support</strong> — assist until advanced care is available</li>
</ul>
<p><strong>Remember:</strong> Call emergency services early (in Israel: 101 MDA / EMS).</p>`,
  },
  'משולש החיים': {
    title: 'The Triangle of Life',
    content: `<h2>The Triangle of Life</h2>
<p>The triangle of life represents the three vital organ systems essential for survival:</p>
<ul>
<li><strong>Brain</strong> — control center; highly sensitive to oxygen deprivation</li>
<li><strong>Heart</strong> — circulates oxygenated blood</li>
<li><strong>Lungs</strong> — provide oxygen and remove carbon dioxide</li>
</ul>
<p>Failure of any one of these creates an immediate life threat.</p>`,
  },
  'המוח – מרכז השליטה של הגוף': {
    title: 'The Brain — The Body’s Control Center',
    content: `<h2>The Brain — The Body’s Control Center</h2>
<p>Although the brain is only about 2% of body weight, it uses roughly <strong>20%</strong> of the body’s oxygen.</p>
<p>Without oxygen, brain cells begin to die within minutes. Protecting airway, breathing, and circulation (ABC) is critical.</p>`,
  },
  'סיווג רמות הכרה': {
    title: 'Levels of Consciousness (AVPU)',
    content: `<h2>Levels of Consciousness — AVPU</h2>
<ul>
<li><strong>A – Alert:</strong> awake and oriented</li>
<li><strong>V – Voice:</strong> responds to verbal stimulus</li>
<li><strong>P – Pain:</strong> responds only to painful stimulus</li>
<li><strong>U – Unresponsive:</strong> no response</li>
</ul>
<p>Reduced consciousness may indicate airway risk, shock, stroke, hypoglycemia, or other emergencies.</p>`,
  },
  'מדדים חיוניים': {
    title: 'Vital Signs',
    content: `<h2>Vital Signs</h2>
<p>Key vital signs in first aid assessment:</p>
<ul>
<li><strong>Respiratory rate (adult):</strong> about 12–20 breaths/min</li>
<li><strong>Pulse (adult):</strong> about 60–100 beats/min</li>
<li><strong>Skin:</strong> color, temperature, moisture (signs of perfusion / shock)</li>
</ul>
<p>Abnormal vitals help identify respiratory distress, shock, or cardiac emergencies.</p>`,
  },
  'החייאה למבוגר - סכמת החייאה': {
    title: 'Adult CPR — Resuscitation Algorithm',
    content: `<h2>Adult CPR</h2>
<p>For an unresponsive adult who is not breathing normally:</p>
<ol>
<li>Ensure scene safety and check responsiveness</li>
<li>Call EMS / activate the emergency response and get an AED</li>
<li>Start high-quality chest compressions</li>
<li>Compression : ventilation ratio for adults = <strong>30:2</strong></li>
<li>Compression depth ≈ 5–6 cm; rate 100–120/min; allow full chest recoil</li>
</ol>
<p>Minimize interruptions. Use an AED as soon as available.</p>`,
  },
  'החייאת ילד': {
    title: 'Child CPR',
    content: `<h2>Child CPR (approx. 1–8 years / prepubertal child)</h2>
<p>Follow pediatric BLS guidelines. With two rescuers, compression:ventilation is often <strong>15:2</strong>.</p>
<p>Use one or two hands as needed for adequate depth (about one-third of chest depth). Get help and an AED early.</p>`,
  },
  'החייאת תינוקות': {
    title: 'Infant CPR',
    content: `<h2>Infant CPR (&lt;1 year)</h2>
<p>Use two fingers (or two-thumb encircling technique for two rescuers) just below the nipple line.</p>
<p>Compression depth ≈ one-third of chest depth. Maintain airway carefully; avoid excessive head tilt.</p>`,
  },
  'דפיברילטור (AED)': {
    title: 'Automated External Defibrillator (AED)',
    content: `<h2>AED — Automated External Defibrillator</h2>
<p>An AED analyzes heart rhythm and advises a shock if indicated (e.g., VF / pulseless VT).</p>
<ul>
<li>Turn on the AED and follow voice prompts</li>
<li>Attach pads correctly; ensure the chest is dry</li>
<li><strong>Do not</strong> use on a wet casualty without drying first</li>
<li>Resume CPR immediately after a shock or if no shock is advised</li>
</ul>`,
  },
  'חנק מגוף זר': {
    title: 'Foreign-Body Airway Obstruction (Choking)',
    content: `<h2>Choking — Foreign-Body Airway Obstruction</h2>
<p>For a conscious adult/child with severe obstruction:</p>
<ol>
<li>Give up to 5 back blows</li>
<li>Then up to 5 abdominal thrusts (Heimlich maneuver)</li>
<li>Repeat until the object is expelled or the person becomes unresponsive</li>
</ol>
<p>If unresponsive, start CPR and check the mouth for visible objects before breaths.</p>`,
  },
  'אסתמה': {
    title: 'Asthma',
    content: `<h2>Asthma Attack</h2>
<p>Help the person sit upright, stay calm, and use their prescribed reliever inhaler if available.</p>
<p>Call EMS if breathing worsens, speech is difficult, or there is no improvement. Do not force the person to lie flat.</p>`,
  },
  'עילפון': {
    title: 'Syncope (Fainting)',
    content: `<h2>Syncope (Fainting)</h2>
<p>If the person is unconscious but breathing normally, place them in the recovery position and elevate the legs if there is no trauma contraindication.</p>
<p>Ensure a clear airway, loosen tight clothing, and call EMS if recovery is delayed or the cause is unclear.</p>`,
  },
  'אלרגיה ושוק אנפילקטי': {
    title: 'Allergy and Anaphylactic Shock',
    content: `<h2>Anaphylaxis</h2>
<p>Anaphylaxis is a life-threatening allergic reaction (airway swelling, breathing difficulty, shock).</p>
<ol>
<li>Call EMS immediately</li>
<li>Use epinephrine auto-injector (e.g., EpiPen) if prescribed/available</li>
<li>Help the person lie flat with legs elevated unless breathing is severely impaired</li>
</ol>`,
  },
  'הרעלות': {
    title: 'Poisoning',
    content: `<h2>Poisoning</h2>
<p>Do not induce vomiting unless instructed by poison control / EMS.</p>
<ul>
<li>Remove the person from further exposure if safe</li>
<li>Call EMS / poison center with substance information if known</li>
<li>Monitor airway, breathing, and consciousness</li>
</ul>`,
  },
  'אוטם בשריר הלב (התקף לב)': {
    title: 'Myocardial Infarction (Heart Attack)',
    content: `<h2>Heart Attack (AMI)</h2>
<p>Common signs: chest pain/pressure, radiation to arm/jaw, sweating, nausea, shortness of breath.</p>
<ol>
<li>Call EMS immediately</li>
<li>Keep the person at rest; loosen tight clothing</li>
<li>If trained and protocols allow, assist with aspirin / prescribed nitroglycerin</li>
<li>Be ready to start CPR if the person becomes unresponsive and not breathing normally</li>
</ol>`,
  },
  'סוכרת והיפוגליקמיה': {
    title: 'Diabetes and Hypoglycemia',
    content: `<h2>Hypoglycemia (Low Blood Sugar)</h2>
<p>If the person is conscious and able to swallow, give fast-acting sugar (glucose gel, juice, candy).</p>
<p>If unresponsive or unable to swallow safely — do not give oral sugar; call EMS and protect the airway.</p>`,
  },
  'שבץ מוחי': {
    title: 'Stroke (CVA)',
    content: `<h2>Stroke — Think FAST</h2>
<ul>
<li><strong>F – Face:</strong> facial droop</li>
<li><strong>A – Arms:</strong> arm weakness</li>
<li><strong>S – Speech:</strong> slurred or strange speech</li>
<li><strong>T – Time:</strong> call EMS immediately</li>
</ul>
<p>Note the time of onset. Do not give food or drink.</p>`,
  },
  'פרכוסים': {
    title: 'Seizures',
    content: `<h2>Seizures</h2>
<ul>
<li>Protect from injury; clear the area</li>
<li>Do <strong>not</strong> restrain or put objects in the mouth</li>
<li>After the seizure, place in recovery position if breathing</li>
<li>Call EMS for first seizure, prolonged seizure, injury, or incomplete recovery</li>
</ul>`,
  },
  'התייבשות': {
    title: 'Dehydration',
    content: `<h2>Dehydration / Heat-Related Illness</h2>
<p>Move to a cool place, loosen clothing, and give fluids if conscious. Seek medical help for severe symptoms, confusion, or inability to drink.</p>`,
  },
  'היפותרמיה (היפותרמיה)': {
    title: 'Hypothermia',
    content: `<h2>Hypothermia</h2>
<p>Move to a warm environment, remove wet clothing, and warm gradually. Handle gently. Call EMS for moderate/severe hypothermia.</p>`,
  },
  'הכשת נחש': {
    title: 'Snakebite',
    content: `<h2>Snakebite</h2>
<p>Keep the person calm and still. Immobilize the bitten limb. Do not cut, suck, or apply a tourniquet unless specifically trained under local protocol. Call EMS.</p>`,
  },
  'מבוא לטראומה': {
    title: 'Introduction to Trauma',
    content: `<h2>Trauma Overview</h2>
<p>Priorities: scene safety, catastrophic bleeding control, airway, breathing, circulation, and rapid EMS activation. Prevent further injury (including spinal motion restriction when indicated).</p>`,
  },
  'פגיעות ראש': {
    title: 'Head Injuries',
    content: `<h2>Head Injuries</h2>
<p>Monitor consciousness (AVPU), pupil changes, vomiting, and neurological decline. Maintain airway. Suspect cervical spine injury with significant mechanism.</p>`,
  },
  'חבלה בעמוד שדרה': {
    title: 'Spinal Injury',
    content: `<h2>Spinal Injury</h2>
<p>Minimize movement of the head and neck. Maintain manual in-line stabilization. Call EMS. Only move if the scene is unsafe or airway cannot be managed.</p>`,
  },
  'שברים בגפיים': {
    title: 'Limb Fractures',
    content: `<h2>Limb Fractures</h2>
<p>Immobilize the injured limb in the position found (if circulation is present). Control bleeding, check distal pulse/sensation/motor function, and seek medical care. Do not realign open fractures unless trained.</p>`,
  },
};

const QUESTION_EN = {
  'מהי עזרה ראשונה?': {
    question: 'What is first aid?',
    options: {
      א: 'Immediate care for a suddenly injured or ill person until professional help arrives',
      ב: 'Full hospital medical treatment',
      ג: 'Treatment only for minor injuries',
      ד: 'Care for adults only',
    },
    explanation:
      'First aid is immediate assistance given to a suddenly injured or ill person until professional medical help arrives.',
  },
  'מהו משולש החיים?': {
    question: 'What is the triangle of life?',
    options: {
      א: 'The three vital organs: brain, heart, and lungs',
      ב: 'The three stages of CPR',
      ג: 'Three severity levels',
      ד: 'Three types of injury',
    },
    explanation:
      'The triangle of life represents the most vital organs: brain, heart, and lungs. Failure of any one is immediately life-threatening.',
  },
  'כמה אחוז מכלל צריכת החמצן של הגוף צורך המוח?': {
    question: 'Approximately what percentage of the body’s oxygen consumption does the brain use?',
    options: { א: 'About 20%', ב: 'About 5%', ג: 'About 50%', ד: 'About 10%' },
    explanation: 'The brain uses about 20% of the body’s oxygen despite being roughly 2% of body weight.',
  },
  'מה מסמל האות A בשיטת AVPU?': {
    question: 'What does the letter A stand for in AVPU?',
    options: {
      א: 'Alert — fully awake and conscious',
      ב: 'Airway',
      ג: 'Action',
      ד: 'Ambulance',
    },
    explanation: 'In AVPU, A means Alert — the person is awake and fully conscious.',
  },
  'מהו מספר הנשימות התקין לדקה למבוגר?': {
    question: 'What is the normal adult respiratory rate per minute?',
    options: {
      א: '12–20 breaths/min',
      ב: '20–30 breaths/min',
      ג: '30–40 breaths/min',
      ד: '40–50 breaths/min',
    },
    explanation: 'A normal adult respiratory rate is about 12–20 breaths per minute.',
  },
  'מהו היחס בין לחיצות חזה להנשמות בהחייאה למבוגר?': {
    question: 'What is the adult CPR compression-to-ventilation ratio?',
    options: {
      א: '30 compressions : 2 breaths',
      ב: '15 compressions : 2 breaths',
      ג: '30 compressions : 1 breath',
      ד: '10 compressions : 1 breath',
    },
    explanation: 'For adult CPR the standard ratio is 30 chest compressions to 2 rescue breaths.',
  },
  'מהו היחס בין לחיצות חזה להנשמות בהחייאת ילד (גיל 1-8 שנים)?': {
    question: 'What is the child CPR compression-to-ventilation ratio (approx. ages 1–8, two rescuers)?',
    options: {
      א: '15 compressions : 2 breaths',
      ב: '30 compressions : 2 breaths',
      ג: '5 compressions : 1 breath',
      ד: '10 compressions : 2 breaths',
    },
    explanation:
      'For child CPR with two rescuers, the ratio is often 15:2, unlike the adult 30:2 ratio.',
  },
  'איך מבצעים לחיצות חזה בהחייאת תינוק?': {
    question: 'How are chest compressions performed in infant CPR?',
    options: {
      א: 'Two fingers (or two thumbs), just below the nipple line',
      ב: 'Two hands in the center of the chest',
      ג: 'One thumb only',
      ד: 'One hand, as in an adult',
    },
    explanation:
      'Infant compressions use two fingers (or the two-thumb encircling technique), below the nipple line in the center of the chest.',
  },
  'מה צריך לעשות לפני שימוש בדפיברילטור על נפגע רטוב?': {
    question: 'What should you do before using an AED on a wet casualty?',
    options: {
      א: 'Dry the casualty first',
      ב: 'Spray water on them',
      ג: 'Apply pads immediately',
      ד: 'Nothing special is needed',
    },
    explanation: 'Dry the chest before AED pad placement so the shock is delivered safely and effectively.',
  },
  'מה הסדר הנכון לטיפול בחנק במבוגר בהכרה?': {
    question: 'What is the correct sequence for choking in a conscious adult?',
    options: {
      א: '5 back blows, then 5 abdominal thrusts (Heimlich)',
      ב: '5 abdominal thrusts, then 5 back blows',
      ג: 'Immediate CPR',
      ד: 'Back blows only',
    },
    explanation:
      'Give up to 5 back blows between the shoulder blades, then up to 5 abdominal thrusts, and repeat.',
  },
  'מה צריך לעשות תחילה בהתקף אסתמה?': {
    question: 'What should you do first during an asthma attack?',
    options: {
      א: 'Help the person sit comfortably and keep them calm',
      ב: 'Start CPR immediately',
      ג: 'Lay the person flat',
      ד: 'Give them water to drink',
    },
    explanation: 'Sitting upright and remaining calm often helps breathing; assist with their inhaler if available.',
  },
  'מה צריך לעשות עם נפגע מחוסר הכרה שעילף ונושם?': {
    question: 'What should you do for an unconscious fainting casualty who is breathing?',
    options: {
      א: 'Place in the recovery position and elevate the legs',
      ב: 'Start CPR immediately',
      ג: 'Stand them up',
      ד: 'Give them water',
    },
    explanation:
      'If unconscious but breathing, use the recovery position; elevating the legs may help cerebral perfusion when appropriate.',
  },
  'מה צריך לעשות ראשון בשוק אנפילקטי?': {
    question: 'What should you do first in anaphylactic shock?',
    options: {
      א: 'Call EMS immediately — this is a life-threatening emergency',
      ב: 'Give water',
      ג: 'Wait and observe',
      ד: 'Have the person walk around',
    },
    explanation: 'Anaphylaxis is life-threatening — call EMS at once and use epinephrine if available.',
  },
  'מה צריך לעשות בהרעלת בליעה?': {
    question: 'What should you do in a case of ingested poisoning?',
    options: {
      א: 'Call EMS / poison control; do not induce vomiting unless instructed',
      ב: 'Induce vomiting immediately',
      ג: 'Give milk in all cases',
      ד: 'Ignore mild symptoms',
    },
    explanation: 'Seek professional advice immediately; do not induce vomiting unless directed.',
  },
  'מה הסימן העיקרי של התקף לב?': {
    question: 'What is a primary sign of a heart attack?',
    options: {
      א: 'Chest pain or pressure, often with sweating or radiation to the arm/jaw',
      ב: 'Only leg pain',
      ג: 'Only a mild headache',
      ד: 'Fever alone',
    },
    explanation: 'Chest discomfort with autonomic signs is classic for myocardial infarction — call EMS immediately.',
  },
  'מה צריך לתת לנפגע בהכרה עם היפוגליקמיה?': {
    question: 'What should you give a conscious person with hypoglycemia?',
    options: {
      א: 'Fast-acting sugar (glucose / sweet drink)',
      ב: 'Insulin',
      ג: 'Water only',
      ד: 'Nothing by mouth ever',
    },
    explanation: 'If conscious and able to swallow, give fast-acting carbohydrate/glucose.',
  },
  'מה מסמל האות F בשיטת FAST לזיהוי שבץ מוחי?': {
    question: 'What does the letter F stand for in FAST for stroke recognition?',
    options: {
      א: 'Face — facial droop',
      ב: 'Fever',
      ג: 'Fracture',
      ד: 'Fluid',
    },
    explanation: 'In FAST, F stands for Face (facial asymmetry / droop).',
  },
  'מה לא צריך לעשות במהלך פרכוס?': {
    question: 'What should you NOT do during a seizure?',
    options: {
      א: 'Force objects into the mouth or restrain the person',
      ב: 'Protect them from injury',
      ג: 'Time the seizure',
      ד: 'Clear nearby hazards',
    },
    explanation: 'Never put objects in the mouth or forcibly restrain during a seizure.',
  },
};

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
      await dbRun(sql);
    } catch (e) {
      console.warn('ALTER skipped/failed:', sql, e.message);
    }
  }
}

async function migrate() {
  console.log('Starting i18n EN migration...');
  await new Promise((r) => setTimeout(r, 400));
  await ensureColumns();

  await dbRun(
    `UPDATE courses SET
      title_en = COALESCE(NULLIF(title_en, ''), $1),
      description_en = COALESCE(NULLIF(description_en, ''), $2)
     WHERE id = 1`,
    ['First Aid Course — Handbook 44', 'First aid, CPR, and emergency care e-learning course']
  );
  console.log('✓ Course EN updated');

  const modules = await dbAll('SELECT id, title FROM modules WHERE course_id = 1');
  for (const m of modules) {
    const en = MODULE_EN[m.title];
    if (en) {
      await dbRun('UPDATE modules SET title_en = ? WHERE id = ?', [en, m.id]);
      console.log(`✓ Module: ${m.title} → ${en}`);
    } else {
      console.warn(`! No EN mapping for module: ${m.title}`);
    }
  }

  const slides = await dbAll(
    `SELECT s.id, s.title FROM slides s
     JOIN modules m ON s.module_id = m.id
     WHERE m.course_id = 1`
  );
  let slideCount = 0;
  for (const s of slides) {
    const map = SLIDE_EN[s.title];
    if (map) {
      await dbRun('UPDATE slides SET title_en = ?, content_en = ? WHERE id = ?', [
        map.title,
        map.content,
        s.id,
      ]);
      slideCount++;
    } else {
      console.warn(`! No EN mapping for slide: ${s.title}`);
    }
  }
  console.log(`✓ Slides EN updated: ${slideCount}/${slides.length}`);

  const questions = await dbAll('SELECT id, question FROM practice_questions');
  let qCount = 0;
  for (const q of questions) {
    const map = QUESTION_EN[q.question];
    if (map) {
      await dbRun(
        'UPDATE practice_questions SET question_en = ?, options_en = ?, explanation_en = ? WHERE id = ?',
        [map.question, JSON.stringify(map.options), map.explanation, q.id]
      );
      qCount++;
    }
  }
  console.log(`✓ Practice questions EN updated: ${qCount}/${questions.length}`);
  console.log('Migration complete. Unmapped items fall back to Hebrew in the UI.');
  if (typeof db.close === 'function') {
    db.close(() => process.exit(0));
  } else {
    process.exit(0);
  }
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
