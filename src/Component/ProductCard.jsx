import React from "react";
import "./ProductCard.css"; // ही CSS फाईल आपण खाली बनवणार आहोत

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      {/* इमेज आणि कॅटेगरी बॅज */}
      <div className="img-container">
        <span className="category-badge">{product.category}</span>
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image" 
        />
      </div>

      {/* प्रॉडक्टची माहिती */}
      <div className="product-details">
        <h3 className="product-title">{product.name}</h3>
        
        <div className="rating">
          ⭐ {product.rating || "4.5"}
        </div>
        
        <div className="price-row">
          <span className="price">₹{product.price}</span>
        </div>

        {/* Add to Cart बटन */}
        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
};

export default ProductCard;