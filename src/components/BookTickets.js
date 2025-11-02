import React, { useEffect, useState } from 'react';
import './BookTickets.css';
const BookTickets = () => {
  const [passengers, setPassengers] = useState([]);
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedPassenger, setSelectedPassenger] = useState('');
  const [selectedFlight, setSelectedFlight] = useState('');
  const [message, setMessage] = useState('');

  // Fetch passengers and flights
  useEffect(() => {
    fetch('http://localhost:4000/passengers')
      .then(res => res.json())
      .then(data => setPassengers(data))
      .catch(err => console.error('Error fetching passengers:', err));

    fetch('http://localhost:4000/flights')
      .then(res => res.json())
      .then(data => setFlights(data))
      .catch(err => console.error('Error fetching flights:', err));

    fetchBookings();
  }, []);

  const fetchBookings = () => {
    fetch('http://localhost:4000/bookings')
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error('Error fetching bookings:', err));
  };

  const handleBooking = () => {
    if (!selectedPassenger || !selectedFlight) {
      setMessage('Please select both a passenger and a flight');
      return;
    }

    fetch('http://localhost:4000/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        passenger_id: selectedPassenger,
        flight_id: selectedFlight
      })
    })
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
        fetchBookings(); // Refresh bookings
      })
      .catch(err => {
        console.error('Error booking ticket:', err);
        setMessage('Booking failed');
      });
  };

  return (
    <div className="book-ticket-container">
      <h2>Book Ticket</h2>

      <div className="form-group">
        <label>Passenger:</label>
        <select onChange={e => setSelectedPassenger(e.target.value)} value={selectedPassenger}>
          <option value="">Select Passenger</option>
          {passengers.map(p => (
            <option key={p.passenger_id} value={p.passenger_id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Flight:</label>
        <select onChange={e => setSelectedFlight(e.target.value)} value={selectedFlight}>
          <option value="">Select Flight</option>
          {flights.map(f => (
            <option key={f.flight_id} value={f.flight_id}>
              {f.flight_no} - {f.source} to {f.destination}
            </option>
          ))}
        </select>
      </div>

      <button onClick={handleBooking}>Book Ticket</button>
      {message && <p>{message}</p>}

      <h3>All Bookings</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Passenger</th>
            <th>Flight</th>
            <th>Route</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.booking_id}>
              <td>{b.booking_id}</td>
              <td>{b.passenger_name}</td>
              <td>{b.flight_no}</td>
              <td>{b.source} → {b.destination}</td>
              <td>{new Date(b.booking_date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookTickets;
