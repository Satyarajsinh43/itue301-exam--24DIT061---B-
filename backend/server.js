// Import required packages
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const mongoose = require('mongoose');

// Create Express application
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hospitalDB';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB connection error:', err.message));


// Enable JSON body parsing middleware
app.use(express.json());

// Enable CORS so frontend applications can communicate with this API
app.use(cors());

// 7. REQUEST LOGGER MIDDLEWARE
// Custom middleware that logs request method, path, and timestamp for every request
function requestLogger(req, res, next) {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
  next();
}

// Apply request logger middleware globally (must be before route handlers)
app.use(requestLogger);

// 3. IN-MEMORY DATA
// Doctors sample array
const doctors = [
  {
    id: 1,
    name: "Dr. Raj Patel",
    email: "raj@example.com",
    specialisation: "Cardiologist",
    available: true
  },
  {
    id: 2,
    name: "Dr. Priya Shah",
    email: "priya@example.com",
    specialisation: "Dentist",
    available: true
  }
];

// Appointments sample array
const appointments = [
  {
    id: 1,
    patientName: "Rahul",
    doctorName: "Dr. Raj Patel",
    date: "2026-08-20",
    timeSlot: "10:00 AM",
    status: "pending",
    reason: "Regular checkup"
  }
];

// 4. GET ALL APPOINTMENTS
// Endpoint to return all appointments (HTTP 200 OK)
app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({
    success: true,
    appointments: appointments
  });
});

// 5. POST NEW APPOINTMENT
// Endpoint to create a new appointment (HTTP 201 Created)
app.post('/api/v1/appointments', (req, res) => {
  const { patientName, doctorName, date, timeSlot, status, reason } = req.body;

  // Create new appointment object with a simple generated ID
  const newAppointment = {
    id: appointments.length + 1,
    patientName: patientName || 'Unknown Patient',
    doctorName: doctorName || 'Unknown Doctor',
    date: date || new Date().toISOString().split('T')[0],
    timeSlot: timeSlot || '10:00 AM',
    status: status || 'pending',
    reason: reason || 'General Visit'
  };

  // Add new appointment to in-memory array
  appointments.push(newAppointment);

  // Return success response with 201 Created status
  res.status(201).json({
    success: true,
    message: "Appointment created successfully",
    appointment: newAppointment
  });
});

// 6. GET ALL DOCTORS
// Endpoint to return all doctors (HTTP 200 OK)
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({
    success: true,
    doctors: doctors
  });
});

// 10. SIMPLE ERROR TEST ROUTE
// Route intentionally throwing an error to demonstrate global error handling middleware
app.get('/api/v1/error', (req, res, next) => {
  next(new Error("Test error"));
});

// 8. GLOBAL ERROR-HANDLING MIDDLEWARE
// Placed LAST in server.js to catch any errors passed to next(err)
app.use((err, req, res, next) => {
  console.error("Error occurred:", err.message);
  res.status(500).json({
    success: false,
    message: "Something went wrong"
  });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
