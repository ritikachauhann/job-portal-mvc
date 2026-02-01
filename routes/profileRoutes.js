const express = require('express');
const router = express.Router();

// Example: assuming you store logged-in user in session
router.get('/profile', (req, res) => {
  const user = req.session.user || {}; // fallback to empty object if session missing
  res.render('profile', {
    session: req.session,
    user,           // pass user object
    success: null,
    error: null
  });
});

module.exports = router;
