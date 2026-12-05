import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// JWT lives in an HTTP-only cookie, so client-side JS can never read it.
const setCookie = (res, id) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

router.post('/register', async (req, res) => {
  const { name = '', email = '', password = '' } = req.body;
  if (name.trim().length < 2) return res.status(400).json({ message: 'Name must be at least 2 characters' });
  if (!emailRx.test(email)) return res.status(400).json({ message: 'Enter a valid email address' });
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'That email is already registered' });

  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  setCookie(res, user._id);
  res.status(201).json(user.toPublic());
});

router.post('/login', async (req, res) => {
  const { email = '', password = '' } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Incorrect email or password' });
  }
  setCookie(res, user._id);
  res.json(user.toPublic());
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
});

router.get('/me', protect, (req, res) => res.json(req.user.toPublic()));

export default router;
