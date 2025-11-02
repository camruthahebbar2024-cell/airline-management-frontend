import React, { useState, useEffect } from 'react';
import './ManageFlights.css';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [formData, setFormData] = useState({
    flight_no: '',
    source: '',
    destination: '',
    seats: '',
    departure_time: '',
    arrival_time: '',
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/flights')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch flights');
        return res.json();
      })
      .then(data => setFlights(data))
      .catch(err => setError(err.message));
  }, []);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!formData.flight_no || !formData.source || !formData.destination) {
      setError('Please fill in flight number, source, and destination');
      return;
    }

    fetch('http://localhost:4000/flights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        flight_no: formData.flight_no,
        source: formData.source,
        destination: formData.destination,
        seats: Number(formData.seats),
        departure_time: formData.departure_time,
        arrival_time: formData.arrival_time,
      }),
    })
    .then(res => {
      if (!res.ok) throw new Error('Failed to add flight');
      return res.json();
    })
    .then(data => {
      setSuccessMessage('Flight added successfully');
      setFlights(prev => [...prev, {
        flight_id: data.flightId,
        flight_no: formData.flight_no,
        source: formData.source,
        destination: formData.destination,
        seats: Number(formData.seats),
        departure_time: formData.departure_time,
        arrival_time: formData.arrival_time,
      }]);
      setFormData({
        flight_no: '',
        source: '',
        destination: '',
        seats: '',
        departure_time: '',
        arrival_time: '',
      });
    })
    .catch(err => setError(err.message));
  };

  const handleDelete = (flight_id) => {
    fetch(`http://localhost:4000/flights/${flight_id}`, {
      method: 'DELETE',
    })
    .then(res => {
      if (!res.ok) throw new Error('Failed to delete flight');
      return res.json();
    })
    .then(() => {
      setFlights(prev => prev.filter(flight => flight.flight_id !== flight_id));
    })
    .catch(err => setError(err.message));
  };

  return (
    <div className="flights-container">
      <h2>Manage Flights</h2>

      {error && <p className="error-message">{error}</p>}
      {successMessage && <p className="success-message">{successMessage}</p>}

      <form onSubmit={handleSubmit} className="flight-form">
        <input
          type="text"
          name="flight_no"
          placeholder="Flight Number"
          value={formData.flight_no}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="source"
          placeholder="Source"
          value={formData.source}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={formData.destination}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="seats"
          placeholder="Number of Seats"
          value={formData.seats}
          onChange={handleChange}
        />
        <input
          type="datetime-local"
          name="departure_time"
          value={formData.departure_time}
          onChange={handleChange}
        />
        <input
          type="datetime-local"
          name="arrival_time"
          value={formData.arrival_time}
          onChange={handleChange}
        />
        <button type="submit">Add Flight</button>
      </form>

      <h3>Current Flights</h3>
      {flights.length === 0 && <p>No flights available</p>}

      <ul className="flights-list">
        {flights.map(flight => (
          <li key={flight.flight_id} className="flight-item">
            <strong>{flight.flight_no}</strong> | {flight.source} → {flight.destination} | Seats: {flight.seats}
            <br />
            Departure: {new Date(flight.departure_time).toLocaleString()}
            <br />
            Arrival: {new Date(flight.arrival_time).toLocaleString()}
            <br />
            <button onClick={() => handleDelete(flight.flight_id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Flights;
