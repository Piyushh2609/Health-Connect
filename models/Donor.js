const mongoose = require('mongoose');


const donorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  organ: { type: String, required: true },
  hospital: { type: String, required: true },
  hospitalDetails: String,
  hospitalPhone: String,
  // add timestamps for createdAt, updatedAt if needed
}, { timestamps: true });

module.exports = mongoose.model('Donor', donorSchema);
