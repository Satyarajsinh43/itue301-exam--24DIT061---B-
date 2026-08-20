import React from 'react';
import { Link } from 'react-router-dom';

// Navigation component rendering links to Home, Doctors, and Booking pages
function Navigation() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/doctors" className="nav-link">Doctors</Link>
      <Link to="/booking" className="nav-link">Book Appointment</Link>
    </nav>
  );
}

export default Navigation;
