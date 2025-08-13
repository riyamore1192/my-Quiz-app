import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../App.css";

function Quiz() {
    const [category, setCategory] = useState('');
    const [numQuestions, setNumQuestions] = useState(5);
    const navigate = useNavigate();

    const handleStart = () => {
        if (!category) {
            alert("Please choose a category to continue.");
            return;
        }

        navigate(`/quiz?category=${category}&count=${numQuestions}`);
    };

    return (
        <div className="quiz-selection-container">

            <div className="form-group">
                <label>📚 Choose a Category:</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">-- Select a topic --</option>
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                    <option value="javascript">JavaScript</option>
                    <option value="react">React</option>
                    <option value="node">Node.js</option>
                    <option value="mongodb">MongoDB</option>
                    <option value="mysql">MYSQL</option>
                </select>
            </div>
            <button className="btn btn-primary" onClick={handleStart}>Start Quiz</button>
        </div>
    );
}

export default Quiz;
