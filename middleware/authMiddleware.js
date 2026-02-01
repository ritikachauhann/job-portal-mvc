
exports.requireAuth = (req,res,next)=>{
  if(!req.session.userId) return res.redirect('/login');
  next();
};
exports.requireRole = role => (req,res,next)=>{
  if(req.session.role!==role) return res.status(403).send('Access denied');
  next();
};
