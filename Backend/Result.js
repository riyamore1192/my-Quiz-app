const mongoose = require("mongoose");

const ResultSchema = new mongoose.Schema({
  username: String,
  category: String,
  score: Number,
  total: Number,
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Result", ResultSchema, 'results');
