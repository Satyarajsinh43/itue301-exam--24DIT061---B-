import React from 'react';

// Reusable AppointmentCard component accepting 5 props:
// patientName, doctorName, date, timeSlot, status
function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  
  // Select CSS class based on status value (confirmed, pending, cancelled)
  const getStatusClass = (statusValue) => {
    if (statusValue === 'confirmed') return 'status-badge status-confirmed';
    if (statusValue === 'pending') return 'status-badge status-pending';
    if (statusValue === 'cancelled') return 'status-badge status-cancelled';
    return 'status-badge';
  };

  return (
    <div className="appointment-card">
      <h3>Appointment Details</h3>
      <p><strong>Patient Name:</strong> {patientName}</p>
      <p><strong>Doctor Name:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Time Slot:</strong> {timeSlot}</p>
      <p>
        <strong>Status:</strong>{' '}
        <span className={getStatusClass(status)}>
          {status}
        </span>
      </p>
    </div>
  );
}

export default AppointmentCard;
