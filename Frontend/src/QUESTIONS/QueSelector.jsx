import React, { useState } from 'react';
// import QuizPage from './QuizPage';
import QuePage from './QuePage';
import "./Queselector.css";
// import { FiCheckCircle } from "react-icons/fi";


const QuizSelector = () => {

  const [username, setUsername] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [difficulty, setDifficulty] = useState('');


  const handleCategorySelect = (category) => {

    if (!username || !difficulty) {
      alert("Please enter your name first")
    }
    setSelectedCategory(category);
  };


  return (
    <div className='select-container'>
      <div className='text'>🧠 Quiz 🧠</div>
      <hr />
      <ul>
        <li className="text-2"> ✅ Sharpen your frontend and backend skills!</li>
        <li className="text-2">✅ Choose a topic and show off your coding power.</li>
        <li className="text-2">✅ Go at your own pace—challenge yourself your way.</li>
      </ul>
      {!selectedCategory ? (
        <div className='option'>
          <div className="text">Enter Your Name </div>
          {/* 🔽 Add this input field */}
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            className="username-input"
          />
          <div className='text'>Select Difficulty Level</div>
          <div className='Buttons'>
            <button className='button-selector' onClick={() => setDifficulty('easy')} disabled={!username}>
              Easy
            </button>
            <button className='button-selector' onClick={() => setDifficulty('intermediate')} disabled={!username}>
              Intermediate
            </button>
            <button className='button-selector' onClick={() => setDifficulty('hard')} disabled={!username}>
              Hard
            </button>
          </div>
          <div className='text'>Select Quiz Category</div>
          <div className='Buttons'>
            {/* 🔽 Disable buttons if no username entered */}
            <button className='button-selector' onClick={() => handleCategorySelect('html')} disabled={!difficulty}>HTML</button>
            <button className='button-selector' onClick={() => handleCategorySelect('css')} disabled={!difficulty}>CSS</button>
            <button className='button-selector' onClick={() => handleCategorySelect('javascript')} disabled={!difficulty}>JavaScript</button>
            <button className='button-selector' onClick={() => handleCategorySelect('react')} disabled={!difficulty}>React</button>
            <button className='button-selector' onClick={() => handleCategorySelect('node')} disabled={!difficulty}>Node JS</button>
            <button className='button-selector' onClick={() => handleCategorySelect('mongodb')} disabled={!difficulty}>MongoDB</button>
            <button className='button-selector' onClick={() => handleCategorySelect('mysql')} disabled={!difficulty}>MySQL</button>
            <button className='button-selector' onClick={() => handleCategorySelect('express')} disabled={!difficulty}>
              Express.js
            </button>

          </div>
        </div>
      ) : (
        <QuePage selectedCategory={selectedCategory} difficulty={difficulty} username={username} />
      )}

    </div>
  );
};

export default QuizSelector;

// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const QuizSelector = () => {
//   const navigate = useNavigate();

//   const handleSelect = (category) => {
//     navigate(`/quiz?category=${category}`);
//   };

//   return (
//     <div>
//       <h2>Select Quiz Category</h2>
//       <button onClick={() => handleSelect('html')}>HTML</button>
//       <button onClick={() => handleSelect('css')}>CSS</button>
//       <button onClick={() => handleSelect('javascript')}>JavaScript</button>
//     </div>
//   );
// };

// export default QuizSelector;

