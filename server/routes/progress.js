import { Router } from 'express';
import Lesson from '../models/Lesson.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/me', protect, async (req, res) => {
  await req.user.populate('completed.lesson', 'title slug subject');
  const completed = req.user.completed
    .filter((c) => c.lesson) // skip lessons removed by a re-seed
    .map((c) => ({ _id: c.lesson._id, slug: c.lesson.slug, title: c.lesson.title, subject: c.lesson.subject, score: c.score, at: c.at }));
  const total = await Lesson.countDocuments();
  res.json({ total, done: completed.length, percent: total ? Math.round((completed.length / total) * 100) : 0, completed, badges: req.user.badges });
});

export default router;
