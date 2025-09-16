import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './views/Home.jsx';
import Register from './views/Register.jsx';
import Login from './views/Login.jsx';
import DarkModeToggle from './components/DarkModeToggle.jsx';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className={darkMode ? 'bg-dark text-light min-vh-100' : 'bg-light text-dark min-vh-100'}>
      <nav className="navbar navbar-expand-lg navbar-light bg-primary px-3">
        <NavLink className="navbar-brand text-white" to="/">EMS</NavLink>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/register">Register</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/login">Login</NavLink>
            </li>
          </ul>
          <DarkModeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </div>
      </nav>

      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
