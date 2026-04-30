import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import ProductCard from "../Component/ProductCard";
import "./CategoryProducts.css"; // नवीन CSS फाईल

const CategoryProducts = ({ addToCart }) => {
  const { name } = useParams(); 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategoryProducts();
    window.scrollTo(0, 0); // पेज उघडल्यावर सर्वात वर दिसेल
  }, [name]); 

  const fetchCategoryProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .ilike('category', name);
    
    if (error) {
      console.error("Error fetching category products:", error);
    } else {
      setProducts(data);
    }
    setLoading(false);
  };

  // कॅटेगरीनुसार वेगवेगळे ॲनिमेटेड Emojis ठरवणे
  const getCategoryEmojis = (categoryName) => {
    const cat = categoryName?.toLowerCase();
    if (cat === 'fruits') return ['🍎', '🍌', '🍇', '🍓', '🍍', '🥭'];
    if (cat === 'vegetables') return ['🥦', '🥕', '🥬', '🍆', '🍅', '🧄'];
    if (cat === 'dairy') return ['🥛', '🧀', '🧈', '🥚', '🐄', '🧊'];
    if (cat === 'meat') return ['🍗', '🥩', '🦐', '🐟', '🥓', '🍳'];
    return ['🛒', '✨', '🛍️', '🌟', '🎁', '🎉']; // Default
  };

  // कॅटेगरीनुसार छान सब-टायटल (Subtitle) ठरवणे
  const getCategorySubtitle = (categoryName) => {
    const cat = categoryName?.toLowerCase();
    if (cat === 'fruits') return "Fresh, juicy, and full of daily vitamins!";
    if (cat === 'vegetables') return "Farm-fresh daily greens for a healthy life.";
    if (cat === 'dairy') return "Pure and fresh milk, cheese, and daily dairy.";
    if (cat === 'meat') return "Premium quality fresh cuts and seafood.";
    return `Explore our finest selection of ${categoryName}.`;
  };

  const currentEmojis = getCategoryEmojis(name);

  return (
    <div className="category-page-wrapper">
      
      {/* --- आकर्षक कॅटेगरी बॅनर (Animated Banner) --- */}
      <div className={`category-banner banner-${name?.toLowerCase()}`}>
        <div className="banner-content">
          <h1 className="category-title">{name}</h1>
          <p className="category-subtitle">{getCategorySubtitle(name)}</p>
        </div>

        {/* तरंगणारे आयकॉन्स */}
        <div className="floating-emojis">
          {currentEmojis.map((emoji, index) => (
            <span key={index} className={`cat-emoji ce-${index + 1}`}>
              {emoji}
            </span>
          ))}
        </div>
      </div>
      
      {/* --- प्रॉडक्ट्स दाखवणारा भाग --- */}
      {loading ? (
        <div className="loading-spinner"><h2>Loading freshest {name}... ⏳</h2></div>
      ) : (
        <div className="products-container">
          {products && products.length > 0 ? (
            products.map((product) => (
               <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))
          ) : (
            <div className="no-products">
              <h2>Oops! 🛒</h2>
              <p>No products available in the {name} category yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;