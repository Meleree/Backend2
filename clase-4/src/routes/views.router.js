import { Router } from 'express';
import passport from 'passport';

const router = Router();

router.get('/login', (req, res) => {
    const error = req.query.error;
    res.render('login', { error, title: 'Login' });
});

router.get('/register', (req, res) => {
    const error = req.query.error;
    res.render('register', { error, title: 'Registro' });
});

router.get(
  '/current',
  passport.authenticate('jwt', { session: false, failureRedirect: '/users/login' }),
  (req, res) => {
    res.render('current', { user: req.user, title: 'Perfil' });
  }
);

router.get('/logout', (req, res) => {
    res.clearCookie('currentUser');
    res.redirect('/users/login');
});

export default router;
