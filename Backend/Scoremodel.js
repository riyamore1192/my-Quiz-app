const mongoose = require('mongoose');

const UserScoreSchema = new mongoose.Schema({
  username: String,
  category: String,
  score: Number,
  total:Number,
  createdAt:Number
});

module.exports = mongoose.model('UserScore', UserScoreSchema, 'results');
