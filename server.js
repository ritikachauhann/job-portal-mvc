
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const profileRoutes = require('./routes/profileRoutes');


const app = express();
mongoose.connect('mongodb://localhost:27017/jobportal');

app.set('view engine','ejs');
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

app.use(session({
  secret:'jobportal-secret',
  store: MongoStore.create({mongoUrl:'mongodb://localhost:27017/jobportal'})
}));

app.use(require('./routes/authRoutes'));
app.use(require('./routes/dashboardRoutes'));
app.use(profileRoutes);



app.get('/',(req,res)=>res.redirect('/login'));

app.listen(3000,()=>console.log('Server running on 3000'));
