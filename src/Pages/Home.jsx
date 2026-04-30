import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaShippingFast, FaLeaf, FaTags } from "react-icons/fa";
import "./Home.css"; // नवीन CSS फाईल

const Home = () => {
  return (
    <div className="home-page">
      
      {/* --- हिरो सेक्शन (Hero Section) --- */}
      <section className="hero-section">
        
        {/* डावीकडील मजकूर */}
        <div className="hero-content">
          <span className="badge">🚀 #1 Grocery App in City</span>
          <h1>
            Bring <span className="highlight">Freshness</span> <br /> 
            To Your Doorstep!
          </h1>
          <p>
            Skip the traffic and long queues. Get premium quality fresh vegetables, 
            fruits, meat, and daily dairy products delivered in minutes.
          </p>
          <Link to="/products" className="hero-btn">
            Shop Now <FaArrowRight className="btn-icon" />
          </Link>
        </div>

        {/* उजवीकडील इमेज आणि ॲनिमेशन */}
        <div className="hero-graphics">
          {/* मुख्य आकर्षक फोटो */}
          <div className="image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop" 
              alt="Fresh Groceries" 
            />
          </div>
          
          {/* तरंगणारे आयकॉन्स (Floating Emojis) */}
          <div className="float-item f-1">🥦</div>
          <div className="float-item f-2">🍎</div>
          <div className="float-item f-3">🥕</div>
          <div className="float-item f-4">🍌</div>
          <div className="float-item f-5">🥛</div>
          <div className="float-item f-6">🛒</div>
        </div>
      </section>

      {/* --- फीचर्स सेक्शन (Why Choose Us) --- */}
      <section className="features-section">
        
        <div className="feature-card">
          <div className="icon-box green"><FaLeaf /></div>
          <h3>100% Fresh</h3>
          <p>Farm-fresh organic produce collected daily for your family.</p>
        </div>

        <div className="feature-card">
          <div className="icon-box orange"><FaShippingFast /></div>
          <h3>Superfast Delivery</h3>
          <p>Get your daily needs delivered to your home within 30 minutes.</p>
        </div>

        <div className="feature-card">
          <div className="icon-box blue"><FaTags /></div>
          <h3>Best Prices</h3>
          <p>We offer the best market prices and amazing daily discounts.</p>
        </div>

      </section>
      
    </div>
  );
};

export default Home;