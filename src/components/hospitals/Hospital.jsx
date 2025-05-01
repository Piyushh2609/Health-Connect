import React, { useState } from 'react';

const hospitals = [
  { name: 'Apollo Hospital', address: 'New Delhi', number: '+91 123 456 7890' },
  { name: 'AIIMS', address: 'Delhi', number: '+91 987 654 3210' },
  { name: 'Fortis Hospital', address: 'Bangalore', number: '+91 555 666 7777' },
  { name: 'Max Healthcare', address: 'Delhi', number: '+91 111 222 3333' },
  { name: 'Medanta', address: 'Gurgaon', number: '+91 444 555 6666' },
  { name: 'Manipal Hospital', address: 'Bangalore', number: '+91 777 888 9999' },
  { name: 'Kokilaben Dhirubhai Ambani Hospital', address: 'Mumbai', number: '+91 800 900 1000' },
  { name: 'Shree Harsha Hospital', address: 'Chennai', number: '+91 901 234 5678' },
  { name: 'BLK Super Speciality Hospital', address: 'Delhi', number: '+91 123 321 4567' },
  { name: 'Rajiv Gandhi Cancer Institute', address: 'Delhi', number: '+91 234 567 8901' },
  { name: 'Tata Memorial Hospital', address: 'Mumbai', number: '+91 654 321 9876' },
  { name: 'Sree Chitra Tirunal Institute', address: 'Trivandrum', number: '+91 908 876 5432' },
  { name: 'The Christian Medical College', address: 'Vellore', number: '+91 342 567 8901' },
  { name: 'Jaslok Hospital', address: 'Mumbai', number: '+91 765 432 1098' },
  { name: 'Narayana Health', address: 'Bangalore', number: '+91 876 543 2109' },
  { name: 'Coco Health Hospital', address: 'Hyderabad', number: '+91 222 333 4444' },
  { name: 'Care Clinic Hospital', address: 'Pune', number: '+91 333 444 5555' },
  { name: 'Reddy’s Medical Center', address: 'Bangalore', number: '+91 555 444 3333' },
  { name: 'Jaypee Hospital', address: 'Noida', number: '+91 444 222 1111' },
  { name: 'BGS Global Hospital', address: 'Bangalore', number: '+91 111 999 8888' },
];

export default function HospitalsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHospitals = hospitals.filter((hospital) =>
    hospital.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-semibold mb-6 text-center text-blue-600">
        🏥 List of Hospitals
      </h1>

      {/* Search Box */}
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          placeholder="Search hospitals by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-2 border border-gray-300 rounded-md w-1/2"
        />
      </div>

      {/* Hospital List */}
      <ul className="space-y-4">
        {filteredHospitals.length > 0 ? (
          filteredHospitals.map((hospital, index) => (
            <li
              key={index}
              className="text-xl text-gray-800 hover:bg-gray-200 px-4 py-2 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              <div>
                <strong>{index + 1}. {hospital.name}</strong>
              </div>
              <div className="text-sm text-gray-600">
                <p>Address: {hospital.address}</p>
                <p>Contact: {hospital.number}</p>
              </div>
            </li>
          ))
        ) : (
          <li className="text-xl text-gray-800">No hospitals found matching your search.</li>
        )}
      </ul>
    </div>
  );
}
