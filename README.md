# Task Manager - Scalable REST API with Authentication & RBAC

A full-stack task management application built with **Node.js**, **Express.js**, **MongoDB**, and **React.js**. Features secure JWT authentication, role-based access control, and a professional UI for managing tasks.

---

## 🚀 Features

### Backend
- ✅ User registration & login with JWT authentication
- ✅ Password hashing using bcrypt
- ✅ Role-based access control (Admin/User)
- ✅ Complete CRUD operations for tasks
- ✅ Task update notes system
- ✅ API versioning (/api/v1/)
- ✅ Input validation & sanitization
- ✅ Centralized error handling
- ✅ Swagger API documentation
- ✅ MongoDB database with Mongoose ODM

### Frontend
- ✅ Modern React 18 with Vite
- ✅ Beautiful amber/orange gradient theme
- ✅ Responsive task cards with click-to-edit
- ✅ Role-based UI components
- ✅ Password visibility toggle
- ✅ Task notes timeline for admins
- ✅ Protected routes with JWT
- ✅ Context API for state management

---

## 📁 Project Structure

```
Basic_CRUD/
├── backend/
│   ├── config/
│   │   ├── database.js          # MongoDB connection
│   │   └── swagger.js           # Swagger configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── taskController.js    # Task CRUD logic
│   ├── middlewares/
│   │   ├── auth.js              # JWT verification
│   │   ├── rbac.js              # Role-based access
│   │   └── errorHandler.js      # Global error handler
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Task.js              # Task schema with notes
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── taskRoutes.js        # Task endpoints
│   ├── utils/
│   │   ├── jwt.js               # JWT helpers
│   │   ├── validator.js         # Validation rules
│   │   └── errorResponse.js     # Error response helper
│   ├── app.js                   # Express app setup
│   ├── server.js                # Server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskModal.jsx    # Task create/edit modal
│   │   │   └── NotesModal.jsx   # Notes timeline modal
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   └── Dashboard.jsx    # Main dashboard
│   │   ├── services/
│   │   │   └── api.js           # API client
│   │   ├── App.jsx              # Root component
│   │   └── main.jsx             # Entry point
│   └── package.json
│
├── README.md                    # This file
└── SCALABILITY.md               # Scalability documentation
```

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js v18+
- **Framework:** Express.js v4.18
- **Database:** MongoDB Atlas / Local MongoDB
- **ODM:** Mongoose v8.0
- **Authentication:** JSON Web Token (JWT)
- **Password Hashing:** bcrypt v2.4
- **Validation:** express-validator v7.0
- **Documentation:** Swagger UI

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite 7.3
- **Routing:** React Router DOM v6
- **HTTP Client:** Fetch API
- **State Management:** Context API
- **Styling:** CSS3 with CSS Variables

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Atlas account or local installation)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Basic_CRUD
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Configure your .env file with your own values
# See .env.example for required variables

# Start backend server
npm run dev

# Server will run on http://localhost:5000
# Swagger docs: http://localhost:5000/api-docs
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
# Copy from .env file in frontend directory and configure if needed

# Start frontend development server
npm run dev

# App will run on http://localhost:5173
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Swagger Documentation
Access interactive API documentation at:
```
http://localhost:5000/api-docs
```

### Authentication Endpoints

#### Register User
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "YourPassword",
  "role": "user"  // "user" or "admin"
}
```

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "your@email.com",
  "password": "YourPassword"
}

Response:
{
  "success": true,
  "token": "<jwt_token>",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### Task Endpoints (Protected)

All task endpoints require JWT token in Authorization header:
```http
Authorization: Bearer <your_jwt_token>
```

#### Create Task (Admin Only)
```http
POST /api/v1/tasks
Content-Type: application/json
Authorization: Bearer <token>

{
  "title": "Complete assignment",
  "description": "Finish the backend developer assignment",
  "status": "pending"  // pending, in-progress, completed
}
```

#### Get All Tasks
```http
GET /api/v1/tasks
GET /api/v1/tasks?status=pending
Authorization: Bearer <token>
```

#### Get Task by ID
```http
GET /api/v1/tasks/:id
Authorization: Bearer <token>
```

#### Update Task
```http
PUT /api/v1/tasks/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "in-progress",
  "note": "Started working on this task"  // Optional: add update note
}
```

#### Delete Task (Admin Only)
```http
DELETE /api/v1/tasks/:id
Authorization: Bearer <token>
```

---

## 👥 User Roles & Permissions

### Admin Role
- ✅ Create new tasks
- ✅ View all tasks
- ✅ Edit any task (full access)
- ✅ Delete any task
- ✅ View task update history from users

### User Role
- ❌ Cannot create tasks
- ✅ View all tasks
- ✅ Update task status and add notes
- ❌ Cannot delete tasks
- ✅ Add progress notes when updating

---

## 🎨 Frontend Features

### Authentication Pages
- Modern gradient design (amber/orange theme)
- Floating bubble animations
- Password visibility toggle
- Form validation
- Error/success messages

### Dashboard
- Role-based interface
- Click-to-edit task cards
- Filter tasks by status
- Professional card design
- Responsive grid layout

### Task Management
- **Admin View:**
  - Create new tasks
  - Full edit capabilities
  - Delete tasks
  - View user update notes
  - Timeline of task updates

- **User View:**
  - "Give Updates" button
  - Status-only update modal
  - Add progress notes
  - View all assigned tasks

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt (10 salt rounds)
- ✅ JWT token-based authentication
- ✅ Token expiry (7 days)
- ✅ Role-based access control middleware
- ✅ Input validation on all routes
- ✅ Sanitized user inputs
- ✅ Protected API endpoints
- ✅ CORS configuration
- ✅ Environment variables for secrets
- ✅ Error messages without sensitive data

---

## 🧪 Testing the Application

### Using Swagger UI
1. Start the backend server
2. Navigate to `http://localhost:5000/api-docs`
3. Click "Authorize" and enter JWT token
4. Test all endpoints interactively

### Manual Testing Flow
1. Register as admin: `POST /api/v1/auth/register` with `"role": "admin"`
2. Login to get JWT token
3. Create tasks using admin account
4. Register a regular user
5. Login as user and test update functionality
6. View notes timeline as admin

### Test Accounts
Create test accounts using the registration endpoint with different roles for testing.

---

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key` |
| `JWT_EXPIRE` | Token expiration time | `7d` |
| `CORS_ORIGIN` | Frontend URL for CORS | `http://localhost:5173` |

---

## 🐛 Common Issues & Solutions

### Backend won't start
- Check if MongoDB is running / connection string is correct
- Verify all environment variables in `.env`
- Check if port 5000 is already in use

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS settings in backend
- Verify API URL in frontend `.env`

### JWT token errors
- Token might be expired (re-login)
- Check JWT_SECRET is same in `.env`
- Ensure Authorization header format: `Bearer <token>`

### Database connection issues
- Verify MongoDB Atlas IP whitelist
- Check network access settings
- Test connection string separately

---

## 📦 npm Scripts

### Backend
```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Add environment variables to hosting platform
2. Set `NODE_ENV=production`
3. Update `CORS_ORIGIN` to frontend URL
4. Deploy from GitHub repository

### Frontend Deployment (Vercel/Netlify)
1. Build project: `npm run build`
2. Deploy `dist` folder
3. Add environment variable for backend API URL
4. Configure redirects for React Router

---




