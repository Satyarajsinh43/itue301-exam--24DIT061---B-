import React from 'react';
import AppointmentCard from '../components/AppointmentCard';

// HomePage Component
function HomePage() {
  return (
    <div className="page-container">
      <h1>Hospital Appointment System</h1>
      <p>
        Welcome to the Hospital Appointment System. Here you can view available doctors and book your medical appointments easily.
      </p>

      <h2>Sample Appointments (Props Demonstration)</h2>
      
      {/* Demonstrating passing appointment data to AppointmentCard using props */}
      <AppointmentCard
        patientName="Rahul Patel"
        doctorName="Dr. Raj Patel"
        date="2026-08-20"
        timeSlot="10:00 AM"
        status="confirmed"
      />

      <AppointmentCard
        patientName="Ananya Sharma"
        doctorName="Dr. Priya Shah"
        date="2026-08-22"
        timeSlot="11:30 AM"
        status="pending"
      />

      <AppointmentCard
        patientName="Vikram Singh"
        doctorName="Dr. Amit Sharma"
        date="2026-08-25"
        timeSlot="02:00 PM"
        status="cancelled"
      />
    </div>
  );
}

export default HomePage;
