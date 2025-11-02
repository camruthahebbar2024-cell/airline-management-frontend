import React, { useState } from 'react';
import ManageFlights from './ManageFlights'; 
import ManagePassengers from './ManagePassengers';
import BookTickets from './BookTickets';
import './AdminDashboard.css';

const AdminDashboard = ({ onLogout }) => {
  const [activeModule, setActiveModule] = useState(null);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Welcome, Admin!</h2>
      <div className="admin-buttons">
        <button className="admin-button" onClick={() => setActiveModule('flights')}>
          Manage Flights
        </button>
        <button className="admin-button" onClick={() => setActiveModule('passengers')}>
          Manage Passengers
        </button>
        <button className="admin-button" onClick={() => setActiveModule('bookings')}>
          Book Tickets
        </button>
        
      </div>

      {/* Render the active module */}
      <div className="module-content">
        {activeModule === 'flights' && <ManageFlights />}
        {activeModule === 'passengers' && <ManagePassengers/> }
        {activeModule === 'bookings' && <BookTickets/>}
    
      </div>

      <button className="logout-button" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
};

export default AdminDashboard;
