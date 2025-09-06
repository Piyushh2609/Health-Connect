import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HospitalPage = () => {
  const [hospitals, setHospitals] = useState([]);
  const [nameFilter, setNameFilter] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const fetchHospitals = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/hospitals/list');
      setHospitals(res.data);
    } catch (err) {
      console.error('Error fetching hospitals:', err);
      setError('Failed to fetch hospitals');
    }
  };

  const handleAddHospital = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/hospitals', {
        name,
        address,
        phoneNumber
      });
      setHospitals([...hospitals, res.data]);
      setName('');
      setAddress('');
      setPhoneNumber('');
      setError('');
    } catch (err) {
      console.error('Error adding hospital:', err);
      setError(err.response?.data?.message || 'Failed to add hospital');
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(nameFilter.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Hospitals</h1>

      {/* Filter Card */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
        <label className="font-medium text-gray-700">Filter by Hospital Name:</label>
        <input
          type="text"
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
          placeholder="e.g. Apollo"
          className="border rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Hospital List */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow-md overflow-x-auto">
        {filteredHospitals.length === 0 ? (
          <p className="text-gray-500">No hospitals found.</p>
        ) : (
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-blue-100 text-left">
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Address</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Donors</th>
              </tr>
            </thead>
            <tbody>
              {filteredHospitals.map((hospital, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50 transition">
                  <td className="px-4 py-2 font-medium">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium">{hospital.name}</td>
                  <td className="px-4 py-2">{hospital.address}</td>
                  <td className="px-4 py-2">{hospital.phoneNumber}</td>
                  <td className="px-4 py-2">{hospital.organCount ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Hospital Form (Full Width) */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full">
        <h2 className="text-2xl font-bold mb-4">Add Hospital</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <form onSubmit={handleAddHospital} className="space-y-3 w-full">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hospital Name"
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address"
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Phone Number"
            className="border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition w-full"
          >
            Add Hospital
          </button>
        </form>
      </div>
    </div>
  );
};

export default HospitalPage;
