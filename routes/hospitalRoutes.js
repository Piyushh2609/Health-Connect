const express = require('express');
const router = express.Router();
const Donor = require('../models/Donor');
const Hospital = require('../models/Hospitals');

// ✅ GET all hospitals
router.get('/', async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    res.json(hospitals);
  } catch (err) {
    console.error('Error fetching hospitals:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ GET hospitals for dropdowns or list
router.get('/list', async (req, res) => {
  try {
    const hospitals = await Hospital.find().select('name address phoneNumber');
    res.json(hospitals);
  } catch (err) {
    console.error('Error fetching hospital list:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ GET hospitals by organ (with donor counts)
router.get('/hospitals-by-organ', async (req, res) => {
  try {
    const organ = req.query.organ?.toLowerCase();
    if (!organ) return res.status(400).json({ message: 'Organ is required' });

    const donorsByHospital = await Donor.aggregate([
      { $match: { organ: { $regex: `^${organ}$`, $options: 'i' } } },
      { $group: { _id: "$hospital", count: { $sum: 1 } } }
    ]);

    if (!donorsByHospital.length) return res.json([]);

    const hospitalNames = donorsByHospital.map(d => d._id);
    const hospitals = await Hospital.find({ name: { $in: hospitalNames } });

    const result = hospitals.map(hospital => {
      const donorInfo = donorsByHospital.find(d => d._id === hospital.name);
      return {
        name: hospital.name,
        address: hospital.address,
        phoneNumber: hospital.phoneNumber,
        organCount: donorInfo ? donorInfo.count : 0
      };
    });

    res.json(result);
  } catch (err) {
    console.error('Error fetching hospitals by organ:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ POST add new hospital
router.post('/', async (req, res) => {
  try {
    const { name, address, phoneNumber } = req.body;
    if (!name || !address || !phoneNumber) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const existing = await Hospital.findOne({ name });
    if (existing) return res.status(400).json({ message: 'Hospital already exists.' });

    const newHospital = new Hospital({ name, address, phoneNumber });
    await newHospital.save();

    res.status(201).json(newHospital);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
