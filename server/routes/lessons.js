import { Router } from 'express';
import Lesson from '../models/Lesson.js';

const router = Router();
const escapeRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// List (no body content) or instant search: GET /api/lessons?q=flex
router.get('/', async (req, res) => {
  const q = (req.query.q || '').toString().trim();
  const rx = q && new RegExp(escapeRx(q), 'i');
  const filter = q ? { $or: [{ title: rx }, { 'content.value': rx }] } : {};
  const lessons = await Lesson.find(filter).select('subject slug title order').sort({ subject: 1, order: 1 }).limit(q ? 8 : 200);
  res.json(lessons);
});

// Single lesson by slug or by Mongo _id
router.get('/:key', async (req, res) => {
  const { key } = req.params;
  const lesson = /^[a-f\d]{24}$/i.test(key) ? await Lesson.findById(key) : await Lesson.findOne({ slug: key });
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  res.json(lesson);
});

export default router;
