# Recruitment & Job Application Tracking System

A RESTful API built with Node.js, Express and MongoDB for managing job postings and tracking applications through the hiring pipeline.

## 🚀 Features

- JWT Authentication & Authorization
- Role-based access control (Admin, Recruiter, Applicant)
- Job posting and management
- Application tracking with hiring pipeline
- Business rules enforcement
- Centralized error handling
- API Documentation with Swagger

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Documentation**: Swagger UI
- **Logging**: Morgan

## 📁 Project Structure
src/
├── controllers/      # Route handlers and business logic
├── routes/           # API route definitions
├── models/           # MongoDB/Mongoose schemas
├── middlewares/      # Auth and error middleware
├── utils/            # Helper functions
├── config/           # Database configuration
├── docs/             # Swagger documentation
└── app.js            # App entry point
## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB installed locally or MongoDB Atlas account

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd recruitment-tracker
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env
```

4. Update `.env` with your values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recruitment-tracker
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

5. Run the server
```bash
npm run dev
```

## 📚 API Documentation

Once the server is running, visit:
http://localhost:5000/api/docs
## 🔐 API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register a new user |
| POST | /api/auth/login | Public | Login user |

### Jobs
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/jobs | Public | Get all open jobs |
| GET | /api/jobs/:id | Public | Get single job |
| POST | /api/jobs | Recruiter/Admin | Create a job |
| PUT | /api/jobs/:id | Recruiter/Admin | Update a job |
| DELETE | /api/jobs/:id | Recruiter/Admin | Delete a job |

### Applications
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/applications | Applicant | Apply for a job |
| GET | /api/applications | Recruiter/Admin | Get all applications |
| GET | /api/applications/my | Applicant | Get my applications |
| GET | /api/applications/:id | Recruiter/Admin | Get single application |
| PUT | /api/applications/:id/status | Recruiter/Admin | Update status |
| PUT | /api/applications/:id/withdraw | Applicant | Withdraw application |

## 👥 Roles

| Role | Permissions |
|------|-------------|
| **Admin** | Full access to everything |
| **Recruiter** | Post jobs, review and update applications |
| **Applicant** | Browse jobs, apply, track and withdraw applications |

## 🧪 Sample .env

```env
PORT=5000
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

## 👨‍💻 Developed By

TS Academy — Group 14
Capstone Project: Recruitment & Job Application Tracking System