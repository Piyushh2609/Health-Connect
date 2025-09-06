import React, { useState } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import './DonorRegister.css';

const socket = io('http://localhost:5000');

const DonorRegister = () => {
  const [name, setName] = useState('');
  const [organ, setOrgan] = useState('');
  const [hospital, setHospital] = useState('');
  const [hospitalDetails, setHospitalDetails] = useState('');
  const [hospitalPhone, setHospitalPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const donorData = {
      name,
      organ,
      hospital,
      hospitalDetails,
      hospitalPhone,
    };

    axios.post('http://localhost:5000/api/donors', donorData)
      .then(response => {
        // The backend emits 'newDonor' socket event, so no need to update UI here manually

        setName('');
        setOrgan('');
        setHospital('');
        setHospitalDetails('');
        setHospitalPhone('');
      })
      .catch(err => {
        setError('Failed to register donor');
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="donor-register-container">
      <h2 className="form-title">Register Donor</h2>
      <form onSubmit={handleSubmit} className="donor-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name"
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            className="form-input"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="organ">Organ</label>
          <input 
            type="text" 
            id="organ"
            value={organ} 
            onChange={(e) => setOrgan(e.target.value)} 
            className="form-input"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="hospital">Hospital</label>
          <input 
            type="text" 
            id="hospital"
            value={hospital} 
            onChange={(e) => setHospital(e.target.value)} 
            className="form-input"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="hospitalDetails">Hospital Details</label>
          <input 
            type="text" 
            id="hospitalDetails"
            value={hospitalDetails} 
            onChange={(e) => setHospitalDetails(e.target.value)} 
            className="form-input"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="hospitalPhone">Hospital Phone Number</label>
          <input 
            type="tel" 
            id="hospitalPhone"
            value={hospitalPhone} 
            onChange={(e) => setHospitalPhone(e.target.value)} 
            className="form-input"
            pattern="[0-9]{10}"
            maxLength="10"
            required
            disabled={loading}
          />
          <small className="phone-instructions">Enter a 10-digit phone number.</small>
        </div>

        {error && <div className="text-red-500 mb-2">{error}</div>}

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Registering...' : 'Register Donor'}
        </button>
      </form>
    </div>
  );
};

export default DonorRegister;
