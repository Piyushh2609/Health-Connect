import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import DonorRegister from '../Donor/DonorRegister';

const socket = io('http://localhost:5000');
const ALL_ORGANS = ['kidney','eyes', 'heart', 'liver', 'lungs', 'pancreas'];

const OrganDashboard = () => {
  const navigate = useNavigate();
  const [donors, setDonors] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [hospitalDetails, setHospitalDetails] = useState({});
  const [organCounts, setOrganCounts] = useState({});

  // Fetch organ counts
  const fetchOrganCounts = () => {
    axios.get('http://localhost:5000/api/donors/organ-counts')
      .then(res => {
        const counts = {};
        ALL_ORGANS.forEach(org => counts[org] = 0);
        res.data.forEach(item => {
          if (item._id) counts[item._id.toLowerCase()] = item.count;
        });
        setOrganCounts(counts);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    axios.get('http://localhost:5000/api/donors')
      .then(res => {
        setDonors(res.data);
        setLastUpdated(new Date());
      });

    fetchOrganCounts();

    // Socket listeners
    socket.on('newDonor', donor => {
      setDonors(prev => [...prev, donor]);
      setLastUpdated(new Date());
      fetchOrganCounts();
    });
    socket.on('donorRemoved', donor => {
      setDonors(prev => prev.filter(d => d._id !== donor._id));
      setLastUpdated(new Date());
      fetchOrganCounts();
    });
    socket.on('organCountsUpdated', data => {
      const counts = {};
      ALL_ORGANS.forEach(org => counts[org] = 0);
      data.forEach(item => {
        if (item._id) counts[item._id.toLowerCase()] = item.count;
      });
      setOrganCounts(counts);
    });

    return () => {
      socket.off('newDonor');
      socket.off('donorRemoved');
      socket.off('organCountsUpdated');
    };
  }, []);

  const handleOrganClick = (organ) => {
    if (selectedOrgan === organ) return setSelectedOrgan(null);

    axios.get('http://localhost:5000/api/hospitals/hospitals-by-organ', { params: { organ } })
      .then(res => {
        setHospitalDetails(prev => ({ ...prev, [organ]: res.data }));
        setSelectedOrgan(organ);
      });
  };

  const formatTimestamp = (ts) => {
    if (!ts) return '';
    const now = new Date();
    const diff = Math.floor((now - ts)/1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff/60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff/3600)} hours ago`;
    return ts.toLocaleString();
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="flex justify-end mb-6">
        <button onClick={() => { localStorage.clear(); navigate('/login'); }} className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl">Logout</button>
      </div>

      <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold mb-6">🦴 Available Organs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_ORGANS.map((organ, i) => (
            <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl shadow-md p-6 cursor-pointer" onClick={() => handleOrganClick(organ)}>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{organ.charAt(0).toUpperCase()+organ.slice(1)}</h3>
              <p className="text-lg text-blue-600 font-medium">{organCounts[organ] || 0} available</p>
              {lastUpdated && <p className="text-sm text-gray-500 mt-2">Last updated: {formatTimestamp(lastUpdated)}</p>}

              {selectedOrgan===organ && (
                <div className="mt-4 bg-white p-4 rounded-xl border border-blue-200">
                  {hospitalDetails[organ]?.length > 0 ? (
                    hospitalDetails[organ].map(h => (
                      <div key={h.name} className="mb-3 p-3 bg-gray-50 rounded border border-gray-300">
                        <h4 className="text-lg font-semibold">{h.name}</h4>
                        <p className="text-gray-600">{h.address}</p>
                        <p className="text-gray-600">📞 {h.phoneNumber}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No hospitals found for this organ.</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      

       {/* Donor Details Button */}
      <div className="bg-white rounded-xl shadow-xl p-8 mb-8 text-center">
        <h2 className="text-2xl font-semibold mb-6">👤 Donor Details</h2>
        <button
          onClick={() => navigate('/donor-details')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          View All Donors
        </button>
      </div>

      <div className="mb-12 flex justify-center">
        <div className="w-full max-w-md bg-white shadow-xl p-6 rounded-xl">
          <DonorRegister />
        </div>
      </div>
    </div>
  );
};

export default OrganDashboard;
