import React from "react";
// import "../App.css";
import { Link } from 'react-router-dom';
import "./Navbar.css"

const Navbar = () => {

  return (
    <div className="main">
      <div className="logo">
       Quizz
      </div>
      <section className="buttons">
        <Link to="/" className="btn">Home</Link>
        <Link to="/login" className="btn">Login</Link>
        <Link to="/dashboard" className="btn">Dashboard</Link>
       
      </section>
    </div>
  )
}

export default Navbar;