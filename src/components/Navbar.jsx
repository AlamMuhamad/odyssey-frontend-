import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <Link to="/">
            <h2>🏛️ ODYSSEY ACADEMY</h2>
          </Link>
        </div>
        <ul className="nav-menu">
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/courses">COURSES</Link></li>
          <li><Link to="/trainers">TRAINERS</Link></li>
          <li><Link to="/gallery">GALLERY</Link></li>
          <li><Link to="/certifications">CERTIFICATIONS</Link></li>
          <li><Link to="/career">CAREER</Link></li>
          <li><Link to="/contact">CONTACT</Link></li>
          
          {isAdmin && (
            <li><Link to="/admin">ADMIN</Link></li>
          )}
          
          {user ? (
            <li className="auth-links">
              <span className="username">👤 {user.username}</span>
              <button onClick={logout} className="logout-btn">LOGOUT</button>
            </li>
          ) : (
            <>
              <li><Link to="/login" className="login-link">LOGIN</Link></li>
              <li><Link to="/register" className="register-link">REGISTER</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;