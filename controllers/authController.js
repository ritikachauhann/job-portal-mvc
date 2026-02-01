
const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getLogin = (req,res)=> res.render('login',{error:null});
exports.getSignup = (req,res)=> res.render('signup',{error:null});

exports.postSignup = async (req,res)=>{
  const {name,email,password,role,phone,company,skills} = req.body;
  const existing = await User.findOne({email});
  if(existing) return res.render('signup',{error:'Email exists'});
  const hashed = await bcrypt.hash(password,10);
  const user = new User({name,email,password:hashed,role,phone,company,skills});
  await user.save();
  req.session.userId=user._id;
  req.session.role=user.role;
  req.session.name=user.name;
  res.redirect('/dashboard');
};

exports.postLogin = async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  if(!user || !(await bcrypt.compare(password,user.password))){
    return res.render('login',{error:'Invalid credentials'});
  }
  req.session.userId=user._id;
  req.session.role=user.role;
  req.session.name=user.name;
  res.redirect('/dashboard');
};

exports.logout = (req,res)=>{
  req.session.destroy(()=>res.redirect('/login'));
};
