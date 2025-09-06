import { useEffect, useState } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const DonorDetailsPage = () => {
  const [donors, setDonors] = useState([]);
  const [error, setError] = useState(null);

  const fetchDonors = () => {
    axios.get('http://localhost:5000/api/donors')
      .then(response => {
        setDonors(response.data);
      })
      .catch(err => {
        setError('Error fetching donor list');
        console.error(err);
      });
  };

  useEffect(() => {
    fetchDonors();

    const handleNewDonor = (newDonor) => {
      setDonors(prev => [...prev, newDonor]);
    };

    const handleDonorRemoved = (removedDonor) => {
      setDonors(prev => prev.filter(d => d._id !== removedDonor._id));
    };

    // Real-time updates
    socket.on('newDonor', handleNewDonor);
    socket.on('donorRemoved', handleDonorRemoved);

    return () => {
      socket.off('newDonor', handleNewDonor);
      socket.off('donorRemoved', handleDonorRemoved);
    };
  }, []);

  const handleRemoveDonor = (id) => {
    if (!window.confirm('Are you sure you want to remove this donor and its hospital?')) return;

    axios.delete(`http://localhost:5000/api/donors/${id}`)
      .then(() => {
        // Update donor list immediately
        setDonors(prev => prev.filter(d => d._id !== id));

        // Notify server to update organ counts (Socket.IO will handle broadcast)
        socket.emit('donorRemoved', { _id: id });

        alert('Donor and associated hospital deleted successfully!');
      })
      .catch(err => {
        alert('Failed to remove donor');
        console.error(err);
      });
  };

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  if (donors.length === 0) {
    return <div className="text-gray-500 text-center mt-10">No donors available.</div>;
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-semibold mb-6 text-center">👥 Donor List</h1>
      <div className="overflow-x-auto bg-white shadow-md rounded-xl p-6">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Organ</th>
              <th className="p-3">Hospital</th>
              <th className="p-3">Hospital Details</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor) => (
              <tr key={donor._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{donor.name}</td>
                <td className="p-3">{donor.organ}</td>
                <td className="p-3">{donor.hospital}</td>
                <td className="p-3">{donor.hospitalDetails}</td>
                <td className="p-3">{donor.hospitalPhone}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleRemoveDonor(donor._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DonorDetailsPage;
