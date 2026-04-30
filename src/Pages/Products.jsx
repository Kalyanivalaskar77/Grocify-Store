import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import ProductCard from "../Component/ProductCard";
import "./Products.css";

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔹 Fetch products from Supabase
  const fetchProducts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error fetching products:", error.message);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  };

  // 🔹 Safe search filter
  const filteredProducts = products.filter((product) =>
    (product.name || product.title || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // 🔥 Add to cart wrapper (clean object send)
  const handleAddToCart = (product) => {
    const cleanProduct = {
      id: product.id,
      name: product.name || product.title,
      price: product.price,
      image: product.image_url || product.image,
      category: product.category || "General",
    };

    addToCart(cleanProduct);
  };

  return (
    <div className="products-page-container">
      
      {/* 🔹 Background animation */}
      <div className="product-bg-animation">
        <span className="p-float">🍎</span>
        <span className="p-float">🥦</span>
        <span className="p-float">🛒</span>
        <span className="p-float">🥕</span>
        <span className="p-float">🍇</span>
        <span className="p-float">🌽</span>
      </div>

      {/* 🔹 Hero Section */}
      <div className="products-hero-section">
        <div className="hero-content">
          <h1>Fresh Market 🔥</h1>
          <p>Search and discover the best groceries!</p>

          <div className="search-box-container">
            <input
              type="text"
              className="main-search-input"
              placeholder="Search products (e.g. Apple)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* 🔹 Product List */}
      <div className="products-container-wrapper">
        <h2 className="section-title">
          {searchTerm
            ? `Results for "${searchTerm}"`
            : "⭐ Our Best Products"}
        </h2>

        <div className="products-container">
          {loading ? (
            <div className="search-loader">
              Loading Fresh Items... 🌿
            </div>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={handleAddToCart}
              />
            ))
          ) : (
            <div className="no-data-found">
              <p>No products found for "{searchTerm}" 😔</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;