import React from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css'; // Assuming you will create a CSS file for styling

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">eHealth App</Link>
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/signup">Sign Up</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;