import React from 'react';

// DoctorsPage Component displaying static list of doctors
function DoctorsPage() {
  return (
    <div className="page-container">
      <h1>Doctors</h1>
      <p>List of available doctors in our hospital:</p>

      <ul className="doctors-list">
        <li className="doctor-item">
          <strong>Dr. Raj Patel</strong> — Cardiologist — <em>Available</em>
        </li>
        <li className="doctor-item">
          <strong>Dr. Priya Shah</strong> — Dentist — <em>Available</em>
        </li>
        <li className="doctor-item">
          <strong>Dr. Amit Sharma</strong> — Neurologist — <em>Available</em>
        </li>
        <li className="doctor-item">
          <strong>Dr. Sneha Reddy</strong> — Pediatrician — <em>Available</em>
        </li>
      </ul>
    </div>
  );
}

export default DoctorsPage;
