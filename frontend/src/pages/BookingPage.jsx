import React, { useState } from 'react';

// BookingPage Component with controlled form using useState
function BookingPage() {
  // useState hooks to manage form state values
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  // Form submit handler
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Appointment Booked Successfully for ${patientName} with ${doctorName}!`);
  };

  return (
    <div className="page-container">
      <h1>Book Appointment</h1>

      <form className="booking-form" onSubmit={handleSubmit}>
        {/* Patient Name Input */}
        <div className="form-group">
          <label>Patient Name:</label>
          <input
            type="text"
            placeholder="Enter patient name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
          />
        </div>

        {/* Doctor Name Input */}
        <div className="form-group">
          <label>Doctor Name:</label>
          <select
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            required
          >
            <option value="">Select Doctor</option>
            <option value="Dr. Raj Patel">Dr. Raj Patel (Cardiologist)</option>
            <option value="Dr. Priya Shah">Dr. Priya Shah (Dentist)</option>
            <option value="Dr. Amit Sharma">Dr. Amit Sharma (Neurologist)</option>
            <option value="Dr. Sneha Reddy">Dr. Sneha Reddy (Pediatrician)</option>
          </select>
        </div>

        {/* Date Input */}
        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        {/* Time Slot Input */}
        <div className="form-group">
          <label>Time Slot:</label>
          <input
            type="text"
            placeholder="e.g. 10:00 AM"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-submit">
          Book Appointment
        </button>
      </form>

      {/* Live state demonstration to show useState working in real-time */}
      <div className="live-preview">
        <h3>Live Form Preview (useState Demonstration)</h3>
        <p><strong>Patient Name:</strong> {patientName ? patientName : 'N/A'}</p>
        <p><strong>You entered:</strong> {patientName}</p>
        <p><strong>Selected Doctor:</strong> {doctorName ? doctorName : 'N/A'}</p>
        <p><strong>Selected Date:</strong> {date ? date : 'N/A'}</p>
        <p><strong>Selected Time Slot:</strong> {timeSlot ? timeSlot : 'N/A'}</p>
      </div>
    </div>
  );
}

export default BookingPage;
