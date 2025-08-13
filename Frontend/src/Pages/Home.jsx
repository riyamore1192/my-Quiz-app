import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../componants/Navbar";
import Catlog from "../componants/Catlog";

const Home = () => {

    const navigate = useNavigate();

    const handlequiz = () => {
        // alert("Please first login to start ur quiz !! ")
        navigate('/queselector');
    }
    return (
        <div className="container">
            <Navbar/>
              <hr/>
            <header>
                <div className="text">🧠 QuizMaster 🧠</div>
                <div className="text">"Test your knowledge. Challenge your limits."</div>
            </header>

            <section className="features">
                <div className="text">Why Choose QuizMaster?</div>
                <ul className="text-2">
                    <li>🧩 Fun & challenging quizzes</li>
                    <li>📊 Instant scoring and feedback</li>
                    <li>🔒 Secure login & user history</li>
                    <li>🏆 Compete and track your progress</li>
                </ul>
            </section>

            <Catlog/>

            <button to="/quiz" onClick={() => handlequiz()} className="NN">Start Quiz</button>

            <footer>
                <p className="text-2">© 2025 QuizMaster. Built by Riya 💻</p>
            </footer>
        </div>
    )
}

export default Home;