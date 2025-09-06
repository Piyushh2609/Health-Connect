const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  organ: [{ type: String, required: true }], // ✅ ARRAY of strings
}, { collection: 'hospitals' }); // force collection name

const Hospital = mongoose.model('Hospital', hospitalSchema);

module.exports = Hospital;
