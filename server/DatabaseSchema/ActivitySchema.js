const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  username: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  input_image: { type: String, required: true },
  annotated_image: { type: String, required: true },
  gradcam: { type: String, required: true },
  guided_gradcam: { type: String, required: true },
  emo_pred: { type: Array, required: true },
  history_source: { type: String, required: true }
});

module.exports = mongoose.model('Activity', activitySchema);