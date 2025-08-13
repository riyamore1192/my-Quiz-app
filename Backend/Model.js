const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  category: { type: String, required: true },
    difficulty: { type: String, enum: ['easy', 'intermediate', 'hard'], required: true }, // ✅ added
  question: { type: String, required: true },
  options: [String],
  answer: { type: String, required: true }
});

module.exports = mongoose.model('Question', questionSchema);
