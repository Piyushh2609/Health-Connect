// const express = require('express');

// const Donor = require('../models/Donor');
// const mongoose = require('mongoose');

// let io; // Socket.io instance

// // Export a function to set io and return router
// module.exports = (socketio) => {
//   io = socketio;
//  const router = require('express').Router();
//   // GET all donors
//   router.get('/', async (req, res) => {
//     try {
//       const donors = await Donor.find();
//       res.json(donors);
//     } catch (err) {
//       res.status(500).json({ message: 'Failed to fetch donors' });
//     }
//   });

//   // POST new donor
//   router.post('/', async (req, res) => {
//     try {
//       const donor = new Donor(req.body);
//       await donor.save();

//       // Emit newDonor event
//       io.emit('newDonor', donor);

//       res.status(201).json(donor);
//     } catch (err) {
//       res.status(400).json({ message: 'Failed to register donor' });
//     }
//   });

//   // DELETE donor by ID
//   router.delete('/:id', async (req, res) => {
//   const { id } = req.params;
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     return res.status(400).json({ message: 'Invalid donor ID format.' });
//   }

//   try {
//     const donor = await Donor.findByIdAndDelete(id);
//     if (!donor) {
//       return res.status(404).json({ message: 'Donor not found' });
//     }

//     io.emit('donorRemoved', donor);
//     res.json({ message: 'Donor removed', donor });
//   } catch (err) {
//     console.error('Error deleting donor:', err);  // <-- Add this line!
//     res.status(500).json({ message: 'Failed to remove donor' });
//   }
// });

//   // You can add other routes like organ counts here if needed

//   return router;
// };
