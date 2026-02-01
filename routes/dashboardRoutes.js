
const router = require('express').Router();
const {requireAuth} = require('../middleware/authMiddleware');
const c = require('../controllers/dashboardController');

router.get('/dashboard',requireAuth,c.dashboard);
module.exports = router;
