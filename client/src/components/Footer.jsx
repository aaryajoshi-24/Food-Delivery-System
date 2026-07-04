import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-brand">
          <h3 className="footer-logo">
            <span>🍔</span> Epic<span className="orange-text">Eats</span>
          </h3>
          <p className="footer-desc">
            Savor the flavor. We connect you with top-rated local eateries, preparing and delivering your favorite meals hot, fresh, and exceptionally fast.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-link" title="Facebook">🌐</a>
            <a href="#" className="social-link" title="Instagram">📸</a>
            <a href="#" className="social-link" title="Twitter">🐦</a>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-list">
              <li><a href="/">Home</a></li>
              <li><a href="/restaurants">Explore Restaurants</a></li>
              <li><a href="/search">Search Restaurants</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">For Users</h4>
            <ul className="footer-list">
              <li><a href="/profile">My Account</a></li>
              <li><a href="/orders">Order History</a></li>
              <li><a href="/cart">My Cart</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-newsletter">
          <h4 className="footer-title">Stay Updated</h4>
          <p className="newsletter-text">Subscribe to receive coupons and discount alerts directly in your inbox.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              className="newsletter-input" 
              placeholder="Enter email address" 
              required 
            />
            <button type="submit" className="newsletter-btn">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p className="copyright-text">
            &copy; {currentYear} EpicEats. All rights reserved. Developed by Aarya Joshi (Restaurant Module).
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
