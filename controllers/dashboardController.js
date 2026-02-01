
const Job = require('../models/Job');
const Application = require('../models/Application');

exports.dashboard = async (req,res)=>{
  if(req.session.role==='employer'){
    const jobs = await Job.find({employerId:req.session.userId});
    const applications = await Application.find({employerId:req.session.userId})
      .populate('jobId').populate('employeeId');
    res.render('employer-dashboard',{user:req.session,jobs,applications});
  } else {
    const jobs = await Job.find().populate('employerId');
    const applications = await Application.find({employeeId:req.session.userId})
      .populate('jobId');
    res.render('employee-dashboard',{user:req.session,jobs,applications});
  }
};
