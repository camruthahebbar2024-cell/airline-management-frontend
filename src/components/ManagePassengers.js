import React, { useEffect, useState } from 'react';
import './ManagePassengers.css';

const ManagePassengers = () => {
  const [passengers, setPassengers] = useState([]);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    id_passport_no: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch all passengers
  const fetchPassengers = () => {
    fetch('http://localhost:4000/passengers')
      .then(res => res.json())
      .then(data => setPassengers(data))
      .catch(() => setError('Failed to fetch passengers'));
  };

  useEffect(() => {
    fetchPassengers();
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add passenger
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    fetch('http://localhost:4000/passengers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        setSuccess('Passenger added successfully');
        setForm({ name: '', phone: '', email: '', id_passport_no: '' });
        fetchPassengers();
      })
      .catch(() => setError('Failed to add passenger'));
  };

  // Delete passenger
  const deletePassenger = (id) => {
    fetch(`http://localhost:4000/passengers/${id}`, {
      method: 'DELETE'
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => {
        fetchPassengers();
      })
      .catch(() => setError('Failed to delete passenger'));
  };

  return (
    <div className="passenger-container">
      <h2>Manage Passengers</h2>

      <form onSubmit={handleSubmit} className="passenger-form">
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="text" name="id_passport_no" placeholder="ID/Passport No" value={form.id_passport_no} onChange={handleChange} required />
        <button type="submit">Add Passenger</button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <table className="passenger-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>ID/Passport No</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {passengers.map(p => (
            <tr key={p.passenger_id}>
              <td>{p.passenger_id}</td>
              <td>{p.name}</td>
              <td>{p.phone}</td>
              <td>{p.email}</td>
              <td>{p.id_passport_no}</td>
              <td>
                <button
                  className="delete-button"
                  onClick={() => deletePassenger(p.passenger_id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManagePassengers;
