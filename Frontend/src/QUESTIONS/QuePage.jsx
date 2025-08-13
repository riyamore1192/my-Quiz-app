import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import "./question.css";
import { useNavigate } from 'react-router-dom';

function QuePage({ selectedCategory, username, difficulty }) {

  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const category = selectedCategory;

  // useEffect(() => {
  //   const selectedQuestions = questionData[category]?.slice(0, count) || [];
  //   setQuestions(selectedQuestions);
  // }, [category, count]);

  const currentQuestion = questions[currentIndex];

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/quiz?category=${category}&difficulty=${difficulty}`);
        const data = await res.json();
        setQuestions(data);
      } catch (error) {
        console.error("Failed to fetch questions:", error);
      }
    };

    fetchQuestions();
  }, [category, difficulty]);


  const handleNext = () => {
    if (!selectedOption) {
      alert("Please select an option.");
      return;

      // if (currentIndex + 1 >= questions.length) {
      //   setQuizFinished(true);

      //   // Submit to backend
      //   fetch("http://localhost:5000/api/submit", {
      //     method: "POST",
      //     headers: { "Content-Type": "application/json" },
      //     body: JSON.stringify({
      //       username: "demo_user", // Replace with logged-in user later
      //       category,
      //       score: selectedOption === currentQuestion.answer ? score + 1 : score,
      //       total: questions.length
      //     })
      //   }).then(res => res.json())
      //     .then(data => console.log("✅ Score submitted:", data))
      //     .catch(err => console.error("❌ Submit error:", err));
      // }
    };
    if (selectedOption === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true); // just mark as finished for now
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  };

  if (questions.length === 0) {
    return <p>⚠️ No questions found for category: {category}</p>;
  }

  const handleSubmit = async () => {
    if (!username.trim()) {
      alert("⚠️ Please enter a username before submitting your score.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          category,
          score,
          total: questions.length,
        }),
      });

      const data = await response.json();
      console.log("✅ Score submitted:", data);
      alert("✅ Score submitted successfully!");


      // ✅ Redirect to dashboard
      navigate('/dashboard'); // make sure route exists

    } catch (error) {
      console.error("❌ Submit error:", error);
      alert("⚠️ Submission failed");
    }
  };

  return (
    <div className="quiz-container">
      <h1>🧠 Web Dev Quiz</h1>

      {quizFinished ? (
        <div className="result">
          <div className='UU'>🎉 Quiz Completed!</div>
          <div className='TT'>Username :  <b>{username}</b></div>
          <div className='TT'>Your Score :  <b>{score} / {questions.length}</b></div>

          <button className="btn" onClick={() => handleSubmit()}>Submit Score</button>
          <button className="btn" onClick={() => handleRestart()}>Restart Quiz</button>
        </div>
      ) : (
        <div className="question-section">
          <h2>Question {currentIndex + 1} of {questions.length}</h2>
          <div className="question-counter">
            {currentIndex + 1} / {questions.length}
          </div>

          <p>{currentQuestion.question}</p>

          <div className="options">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-btn 
      ${selectedOption === option ? 'selected' : ''} 
      ${quizFinished || selectedOption
                    ? option === currentQuestion.answer
                      ? 'correct'
                      : option === selectedOption ? 'wrong'
                        : ''
                    : ''}`}
                onClick={() => handleOptionClick(option)}
                disabled={!!selectedOption} // disable after one selection
              >
                {option}
              </button>
            ))}

          </div>

          <button onClick={() => handleNext()} className="btn next-btn">Next</button>
          {/* <button onClick={() => handleNext()} className="btn next-btn">Submit</button> */}
        </div>
      )}
    </div>
  );
}

export default QuePage;
