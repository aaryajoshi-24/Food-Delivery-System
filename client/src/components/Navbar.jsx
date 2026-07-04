import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <header className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">
            Food<span className="brand-text">Fusion</span>
          </span>
        </Link>

        <nav className="navbar-menu">
          <Link to="/" className={`navbar-link ${isActive("/")}`}>
            Home
          </Link>

          <Link
            to="/restaurants"
            className={`navbar-link ${isActive("/restaurants")}`}
          >
            Explore Restaurants
          </Link>

          <Link
            to="/search"
            className={`navbar-link ${isActive("/search")}`}
          >
            Search
          </Link>
        </nav>

        <div className="navbar-actions">
          <div className="navbar-action-btn cart-icon-btn">
            🛒
            <span className="cart-badge">0</span>
          </div>

          <Link to="/profile" className="navbar-profile-btn">
            👤 Sign In
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;