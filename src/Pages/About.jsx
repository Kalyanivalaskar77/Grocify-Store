import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Floating Background Icons */}
      <div className="floating-icons">
        <span className="icon icon-1">🍎</span>
        <span className="icon icon-2">🥦</span>
        <span className="icon icon-3">🥕</span>
        <span className="icon icon-4">🍇</span>
      </div>

      {/* Hero Section */}
      <div className="about-hero">
        <h1>About <span>Grocify</span></h1>
        <p>Your one-stop destination for fresh, healthy, and organic daily essentials.</p>
      </div>

      {/* Content Section */}
      <div className="about-content">
        <div className="about-text">
          <h2>Who We Are?</h2>
          <p>
            Welcome to <strong>Grocify</strong>, your number one source for all grocery needs. 
            We're dedicated to giving you the very best of fresh vegetables, fruits, and daily 
            essentials, with a focus on quality, customer service, and fast delivery.
          </p>
          <p>
            Founded with the goal of making everyday shopping hassle-free, Grocify bridges the gap 
            between local farmers and your kitchen. Say goodbye to long supermarket queues!
          </p>
        </div>
        <div className="about-image">
          {/* You can replace this URL with an actual image from your project folder later */}
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Fresh Groceries" />
        </div>
      </div>

      {/* Features Section */}
      <div className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="feature-cards">
          <div className="card">
            <h3>🌱 100% Fresh Organic</h3>
            <p>We deliver farm-fresh produce directly to your doorstep.</p>
          </div>
          <div className="card">
            <h3>🚀 Fast Delivery</h3>
            <p>Get your daily essentials delivered within hours, not days.</p>
          </div>
          <div className="card">
            <h3>💳 Secure Payments</h3>
            <p>Safe and encrypted payment gateways for a worry-free checkout.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;