import React, { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import "./Dashboard.css";
import Navbar from "../componants/Navbar";

const Dashboard = () => {

    const [score, setScore] = useState([])

    const navigate = useNavigate();

    const handleLogout = () => {
        // Clear user auth (if any), redirect, or show confirmation
        console.log("Logging out...");
        // Example: localStorage.removeItem("token");
        navigate('/login'); // redirect to login or landing
    };

    const handlequiz = () => {
        // alert("Please first login to start ur quiz !! ")
        navigate('/queselector');
    }

    const fetchScore = () => {
        try {
            fetch("http://localhost:5000/api/score", {
                method: "GET"
            })
                .then(res => res.json())
                .then(data => setScore(data))
                .then(() => {
                    fetchScore(); // ✅ Refresh list after update
                })
        }
        catch (err) {
            console.error("❌ Error in fetching score :", err);
        }
    }

    useEffect(() => {
        fetchScore()
    }, [])

    return (
        <div>
            <div className="dashboard-container">
                <Navbar />
                <hr />
                <div className="text">Dashboard</div>
                <header>
                    <div className="text-2">👋 Welcome, User 🎉</div>
                    <div className="text">Ready to test your dev skills?</div>
                </header>

                <section className="dashboard-actions">
                    <div onClick={() => handlequiz()} className="box">Start New Quiz</div>
                    <div className="box">View Past Results</div>
                </section>

                <section className="user-stats">
                    <div className="dash-h2">Your Score</div>
                    <table className="table  center-table table-bordered table-hover">
                        <thead>
                            <tr colSpan="4" style={{ textAlign: "center" }}>
                                <td colSpan="4" style={{ textAlign: "center" }}>User's Name</td>
                                <td colSpan="4" style={{ textAlign: "center" }}>Quiz catagory</td>
                                <td colSpan="4" style={{ textAlign: "center" }}>Total score</td>
                                <td colSpan="4" style={{ textAlign: "center" }}>Total marks</td>
                                <td colSpan="4" style={{ textAlign: "center" }}>Date and Time</td>

                            </tr>
                        </thead>
                        <tbody>
                            {
                                score.map((sco, id) => {
                                    return (
                                        <tr colSpan="4" style={{ textAlign: "center" }} key={id}>
                                            <td colSpan="4" style={{ textAlign: "center" }}><b>{sco.username}</b></td>
                                            <td colSpan="4" style={{ textAlign: "center" }}>{sco.category}</td>
                                            <td colSpan="4" style={{ textAlign: "center" }}><b>{sco.score}</b></td>
                                            <td colSpan="4" style={{ textAlign: "center" }}>{sco.total}</td>
                                            <td colSpan="4" style={{ textAlign: "center" }}><b>{sco.createdAt}</b></td>

                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </section>

                <button className="logout" onClick={() => handleLogout()}>Logout</button>
            </div>
        </div>
    )
}

export default Dashboard;