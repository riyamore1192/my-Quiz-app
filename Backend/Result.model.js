const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    username: { type: String, required: true },
    category: { type: String, required: true },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

// const ResultModel = mongoose.models.Result || mongoose.model("Result", resultSchema);


module.exports = mongoose.model('Result', resultSchema, 'results');
