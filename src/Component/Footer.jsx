import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingBasket, FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="main-footer">
      {/* --- ॲनिमेटेड फ्लोटिंग ईमोजी --- */}
      <div className="footer-floating-items">
        <span className="f-item fi-1">🍎</span>
        <span className="f-item fi-2">🥦</span>
        <span className="f-item fi-3">🛒</span>
        <span className="f-item fi-4">🥕</span>
        <span className="f-item fi-5">🍌</span>
      </div>

      <div className="footer-wave">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="#ffffff" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>

      <div className="footer-container">
        <div className="footer-section brand-info">
          <div className="footer-logo">
            <FaShoppingBasket className="basket-icon" />
            <h2 className="dark-text">Grocify</h2>
          </div>
          <p className="dark-text">Fresh groceries delivered to your doorstep. Eat fresh, live healthy!</p>
          <div className="social-icons">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-section links">
          <h3 className="dark-text">Quick Links</h3>
          <ul>
            <li><Link to="/" className="dark-text">Home</Link></li>
            <li><Link to="/products" className="dark-text">Products</Link></li>
            <li><Link to="/about" className="dark-text">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h3 className="dark-text">Contact</h3>
          <p className="dark-text"><FaEnvelope className="c-icon" /> support@grocify.com</p>
          <p className="dark-text"><FaMapMarkerAlt className="c-icon" /> Mumbai, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="dark-text">&copy; 2026 Grocify. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;