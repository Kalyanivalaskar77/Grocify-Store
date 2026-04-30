import React from "react";
import { Link } from "react-router-dom";
import "./Categories.css"; // नवीन CSS फाईल

const Categories = () => {
  // आपल्या सर्व कॅटेगरीजचा डेटा (रंग आणि माहितीसह)
  const categoryData = [
    {
      id: 1,
      name: "Fruits",
      icon: "🍎",
      desc: "Fresh, juicy, and daily farm-picked fruits.",
      colorClass: "bg-fruits",
      link: "/category/Fruits" // तुझा जो राऊट असेल तो (उदा. /category/Fruits किंवा /categories/Fruits)
    },
    {
      id: 2,
      name: "Vegetables",
      icon: "🥦",
      desc: "Healthy, green, and organic daily vegetables.",
      colorClass: "bg-vegetables",
      link: "/category/Vegetables"
    },
    {
      id: 3,
      name: "Dairy",
      icon: "🥛",
      desc: "Pure milk, butter, cheese, and fresh eggs.",
      colorClass: "bg-dairy",
      link: "/category/Dairy"
    },
    {
      id: 4,
      name: "Meat",
      icon: "🍗",
      desc: "Premium quality fresh chicken, meat, and seafood.",
      colorClass: "bg-meat",
      link: "/category/Meat"
    }
  ];

  return (
    <div className="all-categories-page">
      
      {/* पेजचा हेडर */}
      <div className="categories-header">
        <h1>Explore <span className="highlight">Categories</span></h1>
        <p>Choose from our wide range of premium quality daily needs.</p>
      </div>

      {/* कॅटेगरीजचे ग्रिड (Cards) */}
      <div className="categories-grid">
        {categoryData.map((cat) => (
          <Link to={cat.link} key={cat.id} className={`cat-main-card ${cat.colorClass}`}>
            
            {/* ॲनिमेटेड आयकॉन */}
            <div className="cat-icon-wrapper">
              <span className="cat-big-icon">{cat.icon}</span>
            </div>
            
            {/* माहिती */}
            <div className="cat-card-info">
              <h2>{cat.name}</h2>
              <p>{cat.desc}</p>
              
              {/* छान Explore बटन */}
              <div className="explore-btn">
                Explore Now <span className="arrow">→</span>
              </div>
            </div>

          </Link>
        ))}
      </div>
      
    </div>
  );
};

export default Categories;