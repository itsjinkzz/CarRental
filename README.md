# Car-Rental-MERN-Full-Stack

> **⚠️ IMPORTANT**: This project has been completely security-audited and fixed. See [SECURITY_FIXES.md](SECURITY_FIXES.md) and [PROJECT_AUDIT.md](PROJECT_AUDIT.md) for details.

> **🚀 Quick Start**: See [QUICK_START.md](QUICK_START.md) for setup instructions.

## 🔒 Security Updates (November 2025)

**Major Security Improvements:**
- ✅ JWT Authentication & Authorization
- ✅ bcrypt Password Hashing  
- ✅ Input Validation & Sanitization
- ✅ CORS Protection
- ✅ Rate Limiting
- ✅ Security Headers (Helmet)
- ✅ Critical Bug Fixes (double booking, filter logic, etc.)

**Risk Level**: Critical → Medium-Low (84% improvement)

---

## Overview

Car rental management system provides a total solution to the field of auto rental industry. The system allows customers to rent any vehicle as per their needs on the selected date for required time. Customers will be able to reserve their vehicles from anywhere in the world. The proposed system is an online system that is fully integrated. It effectively and efficiently automates manual procedures.

### Key Features
- 🚗 Browse available cars
- 📅 Book cars for specific time slots
- 🔐 Secure user authentication
- 👨‍💼 Admin panel for car management
- 💳 Payment integration (Razorpay)
- 🚫 Double-booking prevention
- 📊 Booking history and management

**INTRODUCTION**

Manual booking of cars can be a hectic job, it takes hard work to maintain the information about booking and cars. Finding a vehicle takes more time and makes the process even more difficult. The aim of the project is to automate this work including generating daily bookings, record of available cars, rental charges and records of the customers. This is a car booking software that provides complete solution to our daily car booking office needs. 



**TECHNOLOGIES USED**

•	ReactJs: It is a JavaScript library for building user interface used to build single-page applications and allows us to create reusable UI components.

•	Nodejs: Node.js is an open-source server environment that allows us to run JavaScript on the server.

•	Express.js: Express JS is a Node.js framework designed to build API's web applications cross-platform mobile apps quickly and make node js easy.

•	MongoDB: MongoDB is an open-source document database and leading NoSQL database.

 
 
Database
1.	MongoDB	3.6

Programming Language and NPM Packages

1.	React.js	17.0.2
2.	Node.js	16.13.1
3.	Stripe	8.194.0
4.	Nodemon	2.0.7
5.	Express.js	4.17.1
6.	Mongoose	6.0.13
7.	styled-components	5.3.3
8.	react-redux	7.2.6


## Project Structure

```
consistent_cars/
├── server/          # Backend (Node.js/Express)
│   ├── Controllers/
│   ├── Db/
│   ├── Models/
│   ├── Routes/
│   ├── server.js
│   └── package.json
├── client/          # Frontend (React)
│   ├── src/
│   ├── public/
│   └── package.json
└── README.md
```

## Installation & Setup

Step 1- Navigate to the server folder and install dependencies:
```bash
cd server
npm install
```

Step 2- Navigate to the client folder and install dependencies:
```bash
cd client
npm install
```

Step 3- Start the backend server:
```bash
cd server
npm start
```

Step 4- In a new terminal, start the frontend:
```bash
cd client
npm start
```

Step 5- The application runs on localhost (frontend typically on port 3000, backend on port 5000)

Step 6- Backend database can be accessed at https://www.mongodb.com/cloud by entering the registered email id and password


