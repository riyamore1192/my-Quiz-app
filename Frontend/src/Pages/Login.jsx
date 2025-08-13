// AuthPage.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import "../Pages/Login.css"; // custom styles (next step)
import Navbar from '../componants/Navbar';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className='login-container'>
      <Navbar/>
        <hr/>
    <div className="auth-container">
      <div className="toggle-buttons">
        <button
          className={isLogin ? 'TOGG active' : ''}
          onClick={() => setIsLogin(true)}
        >
          Login
        </button>
        <button
          className={!isLogin ? 'TOGG active' : ''}
          onClick={() => setIsLogin(false)}
        >
          Sign Up
        </button>
      </div>

      <div className="form-wrapper">
        <AnimatePresence mode="wait">
          {isLogin ? (
            <motion.div
              key="login"
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <LoginForm />
            </motion.div>
          ) : (
            <motion.div
              key="signup"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <SignupForm />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    </div>
  );
};

const LoginForm = () => (
  <form className="form-box">
    <div className="UU">Login</div>
    <input type="email" placeholder="Email" required />
    <input type="password" placeholder="Password" required />
    <button type="submit">Login</button>
  </form>
);

const SignupForm = () => (
  <form className="form-box">
    <div className="UU">Sign Up</div>
    <input type="text" placeholder="Username" required />
    <input type="email" placeholder="Email" required />
    <input type="password" placeholder="Password" required />
    <button type="submit">Sign Up</button>
  </form>
);

export default Login;
