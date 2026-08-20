# Hospital Appointment System

Simple beginner-friendly Hospital Appointment System built with React, React Router, and Express.js.

## Tasks Completed

- **Task 1** — React Component Architecture (HomePage, DoctorsPage, BookingPage, AppointmentCard, Navigation)
- **Task 2** — React Routing and State Management (BrowserRouter, Routes, Link, useState form handling)
- **Task 3** — Express REST API + Middleware (server.js, requestLogger, global error middleware, in-memory endpoints)

---

## Frontend Setup

Navigate to the `frontend` folder and start the React app:

```bash
cd frontend
npm install
npm run dev
```

---

## Backend Setup

Navigate to the `backend` folder and start the Express server:

```bash
cd backend
npm install
npm start
```

Alternatively, run:

```bash
node server.js
```

---

## Backend APIs

- **`GET /api/v1/appointments`** — Fetch all appointments (HTTP 200)
- **`POST /api/v1/appointments`** — Create a new appointment (HTTP 201)
- **`GET /api/v1/doctors`** — Fetch all doctors (HTTP 200)
- **`GET /api/v1/error`** — Test global error handling middleware (HTTP 500)
