import React, { useState } from 'react';

// Dummy Data
const organsData = [
  { organ: 'Kidney', hospital: 'Apollo', donor: 'John Doe', hospitalDetails: 'Apollo Hospital, New Delhi, Contact: +91 123 456 7890' },
  { organ: 'Heart', hospital: 'AIIMS', donor: 'Jane Smith', hospitalDetails: 'AIIMS, Delhi, Contact: +91 987 654 3210' },
  { organ: 'Liver', hospital: 'Fortis', donor: 'Alice Johnson', hospitalDetails: 'Fortis Hospital, Bangalore, Contact: +91 555 666 7777' },
  { organ: 'Kidney', hospital: 'AIIMS', donor: 'Michael Brown', hospitalDetails: 'AIIMS, Delhi, Contact: +91 987 654 3210' },
];

const donationStats = [
  { month: 'January', year: 2024, count: 12, details: organsData },
  { month: 'February', year: 2024, count: 18, details: organsData },
  { month: 'March', year: 2024, count: 9, details: organsData },
];

const donors = [
  { name: 'John Doe', age: 34, bloodType: 'O+', organ: 'Kidney' },
  { name: 'Jane Smith', age: 28, bloodType: 'A-', organ: 'Heart' },
  { name: 'Alice Johnson', age: 40, bloodType: 'B+', organ: 'Liver' },
];

// Search filter helper
const filterData = (data, filters) => {
  return data.filter((item) => {
    return (
      (filters.organ === '' || item.organ === filters.organ) &&
      (filters.hospital === '' || item.hospital === filters.hospital) &&
      (filters.donor === '' || item.donor?.toLowerCase().includes(filters.donor.toLowerCase()))
    );
  });
};

export default function OrganDashboard() {
  const [filters, setFilters] = useState({ organ: '', hospital: '', donor: '' });
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [selectedDonationStats, setSelectedDonationStats] = useState(null);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [showDonorDetails, setShowDonorDetails] = useState(false);

  const filteredOrgans = filterData(organsData, filters);

  const handleOrganClick = (organDetails) => {
    setSelectedOrgan(organDetails); // Set the selected organ details
  };

  const handleCloseModal = () => {
    setSelectedOrgan(null); // Close the modal by resetting the selected organ
  };

  const handleDonationClick = (donationDetails) => {
    setSelectedDonationStats(donationDetails);
  };

  const handleCloseDonationModal = () => {
    setSelectedDonationStats(null);
  };

  const handleDonorClick = (donor) => {
    setSelectedDonor(donor);
  };

  const handleCloseDonorModal = () => {
    setSelectedDonor(null);
  };

  // Group organs by type and map hospitals to include all details
  const groupedOrgans = filteredOrgans.reduce((acc, item) => {
    if (!acc[item.organ]) {
      acc[item.organ] = [];
    }
    acc[item.organ].push(item);
    return acc;
  }, {});

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      {/* 🔍 Search Bar */}
      <div className="bg-white shadow-xl rounded-xl p-6 mb-8 flex flex-col sm:flex-row gap-6 items-center border border-gray-300">
        <select
          value={filters.organ}
          onChange={(e) => setFilters({ ...filters, organ: e.target.value })}
          className="p-3 border rounded-xl w-full sm:w-auto bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="">All Organs</option>
          <option value="Heart">Heart</option>
          <option value="Kidney">Kidney</option>
          <option value="Liver">Liver</option>
        </select>

        <select
          value={filters.hospital}
          onChange={(e) => setFilters({ ...filters, hospital: e.target.value })}
          className="p-3 border rounded-xl w-full sm:w-auto bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="">All Hospitals</option>
          <option value="Apollo">Apollo</option>
          <option value="AIIMS">AIIMS</option>
          <option value="Fortis">Fortis</option>
        </select>

        <input
          type="text"
          placeholder="Search Donor Name"
          value={filters.donor}
          onChange={(e) => setFilters({ ...filters, donor: e.target.value })}
          className="p-3 border rounded-xl w-full sm:w-auto bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <button
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl transition duration-200"
          onClick={() => setFilters({ organ: '', hospital: '', donor: '' })}
        >
          Clear Filters
        </button>
      </div>

      {/* 🧑‍⚕️ Available Organs */}
      <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">🦴 Available Organs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.keys(groupedOrgans).length > 0 ? (
            Object.keys(groupedOrgans).map((organ, index) => (
              <div
                key={index}
                className="bg-gray-50 hover:bg-gray-100 rounded-xl shadow-md p-6 cursor-pointer transition duration-200"
                onClick={() => handleOrganClick(groupedOrgans[organ])}
              >
                <h3 className="text-xl font-semibold text-gray-800">{organ}</h3>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No matching data found.</p>
          )}
        </div>
      </div>

      {/* 🏥 Modal with Hospital Details */}
      {selectedOrgan && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 z-10">
          <div className="bg-white p-8 rounded-xl shadow-xl w-96 max-w-full">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Hospital Details</h2>
            <ul>
              {selectedOrgan.map((item, index) => (
                <li key={index} className="border-b pb-4">
                  <strong>{item.hospital}</strong>
                  <p className="text-gray-600">{item.hospitalDetails}</p>
                </li>
              ))}
            </ul>
            <button
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl w-full transition duration-200"
              onClick={handleCloseModal}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 📊 Donation Statistics */}
      <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">📅 Monthly / Yearly Donations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {donationStats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-50 hover:bg-gray-100 p-6 rounded-xl shadow-md cursor-pointer transition duration-200"
              onClick={() => handleDonationClick(stat)}
            >
              <strong className="text-xl text-gray-800">{stat.month} {stat.year}</strong>
              <p className="text-lg text-gray-600">Donations: {stat.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🏥 Modal with Donation Details */}
      {selectedDonationStats && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 z-10">
          <div className="bg-white p-8 rounded-xl shadow-xl w-96 max-w-full">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Donation Details</h2>
            <p><strong>Month:</strong> {selectedDonationStats.month}</p>
            <p><strong>Year:</strong> {selectedDonationStats.year}</p>
            <p><strong>Total Donations:</strong> {selectedDonationStats.count}</p>

            <h3 className="mt-6 font-semibold text-gray-800">Donated Organs:</h3>
            <ul className="space-y-2">
              {selectedDonationStats.details.map((item, index) => (
                <li key={index} className="text-gray-600">
                  <strong>{item.organ}</strong> donated by <em>{item.donor}</em> at <strong>{item.hospital}</strong>
                </li>
              ))}
            </ul>

            <button
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl w-full transition duration-200"
              onClick={handleCloseDonationModal}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🧬 Donor Details */}
      <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6" onClick={() => setShowDonorDetails(!showDonorDetails)}>
          🧬 Donor Details (Click to Toggle)
        </h2>

        {showDonorDetails ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-xl">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Age</th>
                  <th className="p-4">Blood Type</th>
                  <th className="p-4">Organ Donated</th>
                </tr>
              </thead>
              <tbody>
                {donors.map((donor, index) => (
                  <tr key={index} className="border-t cursor-pointer hover:bg-gray-50" onClick={() => handleDonorClick(donor)}>
                    <td className="p-4">{donor.name}</td>
                    <td className="p-4">{donor.age}</td>
                    <td className="p-4">{donor.bloodType}</td>
                    <td className="p-4">{donor.organ}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">Click on the title to view donor details.</p>
        )}
      </div>

      {/* 🏥 Modal with Donor Details */}
      {selectedDonor && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 z-10">
          <div className="bg-white p-8 rounded-xl shadow-xl w-96 max-w-full">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Donor Details</h2>
            <p><strong>Name:</strong> {selectedDonor.name}</p>
            <p><strong>Age:</strong> {selectedDonor.age}</p>
            <p><strong>Blood Type:</strong> {selectedDonor.bloodType}</p>
            <p><strong>Organ Donated:</strong> {selectedDonor.organ}</p>
            <button
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl w-full transition duration-200"
              onClick={handleCloseDonorModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
