import { Router } from 'express';
import Quiz from '../models/Quiz.js';
import Lesson from '../models/Lesson.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const PASS_MARK = 60;
const SUBJECT_NAMES = { html: 'HTML', css: 'CSS', js: 'JavaScript' };

// Questions are sent WITHOUT answers
router.get('/:lessonId', async (req, res) => {
  const quiz = await Quiz.findOne({ lesson: req.params.lessonId });
  if (!quiz) return res.status(404).json({ message: 'No quiz for this lesson' });
  res.json({ questions: quiz.questions.map((q) => ({ question: q.question, options: q.options })) });
});

router.post('/:lessonId/submit', protect, async (req, res) => {
  const quiz = await Quiz.findOne({ lesson: req.params.lessonId });
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!quiz || !lesson) return res.status(404).json({ message: 'Quiz not found' });

  const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
  const results = quiz.questions.map((q, i) => ({ correct: q.answer, chosen: answers[i], isCorrect: answers[i] === q.answer }));
  const score = results.filter((r) => r.isCorrect).length;
  const percent = Math.round((score / quiz.questions.length) * 100);
  const passed = percent >= PASS_MARK;
  const newBadges = [];

  if (passed) {
    const user = req.user;
    const entry = user.completed.find((c) => String(c.lesson) === String(lesson._id));
    if (!entry) user.completed.push({ lesson: lesson._id, score: percent });
    else if (percent > entry.score) entry.score = percent;

    const award = (name) => { if (!user.badges.includes(name)) { user.badges.push(name); newBadges.push(name); } };
    award('First Lesson Completed');
    if (percent === 100) award('Quiz Master');

    const subjectIds = (await Lesson.find({ subject: lesson.subject }).select('_id')).map(String);
    const done = new Set(user.completed.map((c) => String(c.lesson)));
    if (subjectIds.every((id) => done.has(id))) award(`${SUBJECT_NAMES[lesson.subject]} Master`);

    await user.save();
  }

  res.json({ score, total: quiz.questions.length, percent, passed, results, newBadges, user: req.user.toPublic() });
});

export default router;
