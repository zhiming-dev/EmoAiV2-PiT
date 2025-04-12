const mongoose = require('mongoose');

const sampleSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true },
  imageId: { type: String, required: true },
  availableFor: { type: String, required: true }
});

const Sample = mongoose.model('Sample', sampleSchema);

module.exports = Sample;