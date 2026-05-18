# PulseBoard Productivity SaaS

A full-stack real-time productivity management system built with React, Redux Toolkit, Express, MongoDB, JWT, Mongoose, and Socket.io.

## Features

- JWT register/login flow with protected frontend routes
- Persisted Redux auth state
- User-specific task CRUD
- Task status updates: `Pending`, `In Progress`, `Completed`
- Dynamic priority engine based on deadline proximity
- Overdue and high-priority highlighting
- Socket.io task synchronization across active sessions for the same user
- Real-time productivity analytics
- Responsive Tailwind UI

## Project Structure

```txt
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  sockets/
frontend/
  src/
    components/
    layouts/
    pages/
    redux/
    services/
    utils/
```

## Module Build Notes

### Module 1: Authentication & Task CRUD

Created backend files:

- `backend/server.js`
- `backend/config/db.js`
- `backend/models/User.js`
- `backend/models/Task.js`
- `backend/middleware/authMiddleware.js`
- `backend/middleware/errorMiddleware.js`
- `backend/controllers/authController.js`
- `backend/controllers/taskController.js`
- `backend/routes/authRoutes.js`
- `backend/routes/taskRoutes.js`

Created frontend files:

- `frontend/src/pages/AuthPage.jsx`
- `frontend/src/pages/DashboardPage.jsx`
- `frontend/src/components/ProtectedRoute.jsx`
- `frontend/src/components/TaskForm.jsx`
- `frontend/src/components/TaskCard.jsx`
- `frontend/src/components/TaskList.jsx`
- `frontend/src/redux/slices/authSlice.js`
- `frontend/src/redux/slices/taskSlice.js`
- `frontend/src/services/api.js`
- `frontend/src/services/storage.js`

### Module 2: Smart Priority Engine

Created/updated files:

- `backend/models/Task.js`
- `backend/controllers/taskController.js`
- `frontend/src/utils/priority.js`
- `frontend/src/redux/slices/taskSlice.js`
- `frontend/src/components/TaskCard.jsx`
- `frontend/src/pages/DashboardPage.jsx`

Priority rules:

- Completed tasks score `0`
- Overdue tasks score `100`
- Due within 24 hours score `90`
- Due within 72 hours score `70`
- Due within 7 days score `50`
- Later tasks score `25`
- Same-score tasks are ordered by earlier `createdAt`

### Module 3: Real-Time Task Updates

Created/updated files:

- `backend/sockets/socketManager.js`
- `backend/server.js`
- `backend/controllers/taskController.js`
- `frontend/src/services/socket.js`
- `frontend/src/components/SocketBridge.jsx`
- `frontend/src/redux/slices/taskSlice.js`

Socket events:

- `tasks:sync`: emitted after create, update, status update, and delete

Each socket joins a room based on the authenticated user id, so task updates sync across that user's open sessions without exposing private tasks to other users.

### Module 4: Productivity Dashboard

Created/updated files:

- `backend/controllers/analyticsController.js`
- `backend/routes/analyticsRoutes.js`
- `frontend/src/redux/slices/analyticsSlice.js`
- `frontend/src/components/StatCard.jsx`
- `frontend/src/components/CategoryDistribution.jsx`
- `frontend/src/pages/DashboardPage.jsx`

Analytics returned:

- Total tasks
- Completed tasks
- Pending tasks
- In-progress tasks
- Tasks completed today
- Category-wise distribution
- Most active category

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/productivity_saas
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Examples are included in:

- `backend/.env.example`
- `frontend/.env.example`

## Local Run Instructions

1. Start MongoDB locally or provide a MongoDB Atlas connection string.

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Start the backend:

```bash
npm run dev
```

4. Install frontend dependencies in a second terminal:

```bash
cd frontend
npm install
```

5. Start the frontend:

```bash
npm run dev
```

6. Open:

```txt
http://localhost:5173
```

## API Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks

All task routes require:

```http
Authorization: Bearer <jwt>
```

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/status`
- `DELETE /api/tasks/:id`

### Analytics

- `GET /api/analytics`

## Deployment

### Backend on Render

1. Push this project to GitHub.
2. Create a new Render Web Service.
3. Set root directory to `backend`.
4. Build command:

```bash
npm install
```

5. Start command:

```bash
npm start
```

6. Add environment variables from `backend/.env.example`.
7. Set `MONGO_URI` to MongoDB Atlas.
8. Set `CLIENT_URL` to your deployed frontend URL.

### Frontend on Vercel

1. Import the GitHub project into Vercel.
2. Set root directory to `frontend`.
3. Build command:

```bash
npm run build
```

4. Output directory:

```txt
dist
```

5. Add environment variables:

```env
VITE_API_URL=https://your-render-backend.onrender.com/api
VITE_SOCKET_URL=https://your-render-backend.onrender.com
```

### Production Notes

- Use a strong `JWT_SECRET`.
- Use HTTPS for frontend and backend.
- For higher-security production auth, move JWT storage to HTTP-only cookies and enable CSRF protection.
- Keep MongoDB Atlas network access restricted to trusted deployment hosts when possible.
