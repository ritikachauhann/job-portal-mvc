🚀 Job Portal Web Application (MVC)

A Full Stack Job Portal Web Application built using Node.js, Express.js, MongoDB, and EJS, following the MVC (Model–View–Controller) architecture.
This project supports role-based authentication for Employees and Employers with features like profile management and resume upload.

🎯 Designed to demonstrate real-world backend concepts and suitable for internship & fresher-level interviews.

✨ Features
🔐 Authentication & Authorization

User Signup & Login

Role-based access (Employee / Employer)

Session-based authentication

Protected routes using middleware

👤 Employee Module

Employee dashboard

View & update profile

Add skills, education, experience & bio

Resume upload (PDF only)

Download uploaded resume

🏢 Employer Module

Employer dashboard

Company profile management

Role-based UI

Job posting structure (extendable)

📄 Resume Upload

Implemented using Multer

Handles multipart/form-data

PDF file validation

Resume linked to employee profile in MongoDB

Secure download option

🛠️ Tech Stack

Frontend

EJS

HTML5

CSS3

JavaScript

Backend

Node.js

Express.js

Database

MongoDB

Mongoose

Architecture

MVC (Model–View–Controller)

📂 Project Structure
job-portal-mvc/
│── server.js
│
├── controllers/
│   ├── authController.js
│   ├── dashboardController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Job.js
│   └── Application.js
│
├── routes/
│   ├── authRoutes.js
│   ├── dashboardRoutes.js
│   └── profileRoutes.js
│
├── public/
│   ├── css/
│   └── js/
│
├── views/
│   ├── login.ejs
│   ├── signup.ejs
│   ├── profile.ejs
│   ├── employee-dashboard.ejs
│   └── employer-dashboard.ejs
│
├── README.md
├── .gitignore
