
const router = require('express').Router();
const c = require('../controllers/authController');

router.get('/login',c.getLogin);
router.post('/login',c.postLogin);
router.get('/signup',c.getSignup);
router.post('/signup',c.postSignup);
router.get('/logout',c.logout);

module.exports = router;
