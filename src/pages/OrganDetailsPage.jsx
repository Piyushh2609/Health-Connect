import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const OrganDetailsPage = () => {
  const { organ } = useParams();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const organName = organ ? organ.charAt(0).toUpperCase() + organ.slice(1).toLowerCase() : '';

  const fetchHospitals = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/hospitals/hospitals-by-organ', {
        params: { organ }
      });
      setHospitals(response.data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError('Error fetching hospital details. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (organ) fetchHospitals();

    // Listen for real-time updates
    socket.on('newDonor', fetchHospitals);
    socket.on('donorRemoved', fetchHospitals);

    return () => {
      socket.off('newDonor', fetchHospitals);
      socket.off('donorRemoved', fetchHospitals);
    };
  }, [organ]);

  return (
    <main className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl font-semibold mb-6">{organName} Hospitals</h1>

      {loading ? (
        <p className="text-gray-600">Loading hospitals...</p>
      ) : error ? (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>
      ) : hospitals.length > 0 ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital) => (
            <article
              key={hospital._id}
              className="bg-white border border-gray-200 rounded-xl shadow-md p-6"
            >
              <h3 className="text-xl font-semibold text-gray-800">{hospital.name}</h3>
              <p className="text-gray-600">{hospital.address}</p>
              <p className="text-gray-600">📞 {hospital.phoneNumber}</p>
              <p className="text-gray-600">
                {hospital.organCount > 0 ? `${hospital.organCount} available` : 'No availability for this organ.'}
              </p>
              <p className="text-gray-400 text-sm mt-2">
                Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Just now'}
              </p>
            </article>
          ))}
        </section>
      ) : (
        <p className="text-gray-500">No hospitals found for this organ.</p>
      )}
    </main>
  );
};

export default OrganDetailsPage;
