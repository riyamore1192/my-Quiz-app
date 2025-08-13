const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Question = require('./Model.js'); // your model
const Result = require('./Result.model.js'); // new model
// const UserScore = require('./Scoremodel.js')
// const ResultModel = mongoose.models.Result || mongoose.model("Result", resultSchema);

// GET /api/quiz?category=html
router.get('/quiz', async (req, res) => {
  try {
    const { category, difficulty } = req.query;

    console.log("Incoming query:", { category, difficulty });


    // 🧠 Validate input
    if (!category || !difficulty) {
      return res.status(400).json({ error: 'Category and difficulty are required' });
    }

    const questions = await Question.find({ category, difficulty });
    console.log(`📦 Found ${questions.length} questions for ${category} - ${difficulty}`);

    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// api for submitting the score
router.post('/submit', async (req, res) => {

  const { username, category, score, total } = req.body;

  try {

    console.log("📥 Incoming request body:", req.body);

    const result = new Result({ username, category, score, total });
    await result.save();
    res.json({ success: true, message: "Score saved!" });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save result' });
  }
});

// api for displaying the score by user
router.get('/score/:username', async (req, res) => {

  const username = req.params.username;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }


  try {
    const score = await Result.find({username}, 'username category score total createdAt');
    res.json(score);
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router;


// you'll create this

// router.post("/submit", async (req, res) => {
//   try {
//     const { username, category, score, total } = req.body;

//     const result = new ResultModel({ username, category, score, total });
//     await result.save();

//     res.status(200).json({ message: "Score saved successfully!" });
//   } catch (err) {
//     console.error("❌ Error saving result:", err);
//     res.status(500).json({ error: "Failed to save result" });
//   }
// });



// router.get('/results/:username', async (req, res) => {
//   try {
//     const results = await Result.find({ username: req.params.username }).sort({ createdAt: -1 });
//     res.json(results);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch results' });
//   }
// });


