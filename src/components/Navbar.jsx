import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const handleLogout = () => {
    localStorage.removeItem('auth');
  };

  return (
    <nav>
      <ul>
        <li><Link to="/">Головна</Link></li>
        <li><Link to="/profile">Профіль</Link></li>
        <li><Link to="/login">Вхід</Link></li>
        <li><button onClick={handleLogout}>Вийти</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;