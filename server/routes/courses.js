const express = require('express');
const db = require('../config/database');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { getLocale, localizeCourse, localizeModule } = require('../utils/locale');

const router = express.Router();

// Get all courses
router.get('/', authenticateToken, (req, res) => {
  const locale = getLocale(req);
  db.all('SELECT * FROM courses ORDER BY id DESC', (err, courses) => {
    if (err) {
      return res.status(500).json({ error: 'שגיאה בטעינת הקורסים' });
    }
    const list = Array.isArray(courses) ? courses.map((c) => localizeCourse(c, locale)) : [];
    res.json(list);
  });
});

// Get course with modules
router.get('/:courseId', authenticateToken, (req, res) => {
  const { courseId } = req.params;
  const locale = getLocale(req);

  db.get('SELECT * FROM courses WHERE id = ?', [courseId], (err, course) => {
    if (err || !course) {
      return res.status(404).json({ error: 'קורס לא נמצא' });
    }

    db.all(
      'SELECT * FROM modules WHERE course_id = ? ORDER BY order_index ASC',
      [courseId],
      (err, modules) => {
        if (err) {
          return res.status(500).json({ error: 'שגיאה בטעינת הנושאים' });
        }
        const localized = localizeCourse(course, locale);
        localized.modules = Array.isArray(modules)
          ? modules.map((m) => localizeModule(m, locale))
          : [];
        res.json(localized);
      }
    );
  });
});

// Create course (instructor only)
router.post('/', authenticateToken, requireRole(['instructor', 'admin']), (req, res) => {
  const { title, description, title_en, description_en } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'נא להזין כותרת לקורס' });
  }

  db.run(
    'INSERT INTO courses (title, description, title_en, description_en) VALUES (?, ?, ?, ?)',
    [title, description, title_en || null, description_en || null],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'שגיאה ביצירת קורס' });
      }
      res.json({ id: this.lastID, title, description, title_en, description_en });
    }
  );
});

// Create module (instructor only)
router.post('/:courseId/modules', authenticateToken, requireRole(['instructor', 'admin']), (req, res) => {
  const { courseId } = req.params;
  const { title, orderIndex, title_en } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'נא להזין כותרת לנושא' });
  }

  db.run(
    'INSERT INTO modules (course_id, title, title_en, order_index) VALUES (?, ?, ?, ?)',
    [courseId, title, title_en || null, orderIndex || 0],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'שגיאה ביצירת נושא' });
      }
      res.json({ id: this.lastID, courseId, title, title_en, orderIndex: orderIndex || 0 });
    }
  );
});

module.exports = router;
