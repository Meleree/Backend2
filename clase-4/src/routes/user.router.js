import { Router } from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import passport from 'passport';
import { loginUser, registerUser } from '../controllers/user.controller.js';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.get(
  '/current',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    res.json({ status: 'success', payload: req.user });
  }
);

router.get('/logout', (req, res) => {
  res.clearCookie('currentUser');
  res.json({ status: 'success', message: 'Logged out' });
});

router.get(
  '/',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const users = await User.find().lean();
    res.json(users);
  }
);

router.get(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const user = await User.findById(req.params.id).lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  }
);

router.put(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    if (req.body.password) req.body.password = bcrypt.hashSync(req.body.password, 10);
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
    res.json(updated);
  }
);

router.delete(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    await User.findByIdAndDelete(req.params.id);
    res.json({ status: 'success', message: 'User deleted' });
  }
);

export default router;
