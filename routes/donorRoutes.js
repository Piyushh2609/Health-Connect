const express = require('express');
const mongoose = require('mongoose');
const Donor = require('../models/Donor');
const Hospital = require('../models/Hospitals');

module.exports = function (io) {
  const router = express.Router();

  // Emit organ counts to frontend
  const emitOrganCounts = async () => {
    try {
      const counts = await Donor.aggregate([
        { $group: { _id: { $toLower: "$organ" }, count: { $sum: 1 } } }
      ]);
      io.emit('organCountsUpdated', counts);
    } catch (err) {
      console.error('Error emitting organ counts:', err);
    }
  };

  // GET all donors
  router.get('/', async (req, res) => {
    try {
      const donors = await Donor.find();
      res.json(donors);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to fetch donors' });
    }
  });

  // GET organ counts
  router.get('/organ-counts', async (req, res) => {
    try {
      const counts = await Donor.aggregate([
        { $group: { _id: { $toLower: "$organ" }, count: { $sum: 1 } } }
      ]);
      res.json(counts);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to get organ counts' });
    }
  });

  // POST donor
  router.post('/', async (req, res) => {
    try {
      const { name, organ, hospital, hospitalDetails, hospitalPhone } = req.body;
      if (!name || !organ || !hospital) {
        return res.status(400).json({ message: 'Name, organ, and hospital are required.' });
      }

      // Create hospital if not exists
      let hospitalRecord = await Hospital.findOne({ name: hospital });
      if (!hospitalRecord) {
        hospitalRecord = new Hospital({
          name: hospital,
          address: hospitalDetails || 'Not provided',
          phoneNumber: hospitalPhone || 'N/A',
          organ: [organ]
        });
        await hospitalRecord.save();
      } else if (!hospitalRecord.organ.includes(organ)) {
        hospitalRecord.organ.push(organ);
        await hospitalRecord.save();
      }

      const newDonor = new Donor({ name, organ, hospital, hospitalDetails, hospitalPhone });
      const savedDonor = await newDonor.save();

      io.emit('newDonor', savedDonor);
      await emitOrganCounts();

      res.status(201).json(savedDonor);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Failed to register donor' });
    }
  });

  // DELETE donor
  router.delete('/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid donor ID format.' });
      }

      const donor = await Donor.findByIdAndDelete(id);
      if (!donor) return res.status(404).json({ message: 'Donor not found' });

      io.emit('donorRemoved', donor);
      await emitOrganCounts();

      res.json({ message: 'Donor removed', donor });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to remove donor' });
    }
  });

  return router;
};
