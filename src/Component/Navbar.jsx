import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; 
import { FaShoppingCart, FaShoppingBasket, FaSignOutAlt, FaUserEdit, FaEnvelope, FaUserShield, FaShoppingBag } from "react-icons/fa"; // 🔴 FaShoppingBag ॲड केले
import { supabase } from "../supabaseClient"; 
import "./Navbar.css";

// 🟢 इथे आपण App.jsx कडून येणारे cartCount आणि userRole घेत आहोत
function Navbar({ setIsLoggedIn, cartCount, userRole }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [initial, setInitial] = useState("");
  const [userData, setUserData] = useState({ firstName: "", lastName: "", email: "" });
  const [showDropdown, setShowDropdown] = useState(false); 

  useEffect(() => {
    const getUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const fName = user.user_metadata?.first_name || "";
        const lName = user.user_metadata?.last_name || "";
        setUserData({
          firstName: fName,
          lastName: lName,
          email: user.email
        });
        
        // नावाचे किंवा ईमेलचे पहिले अक्षर सेट करा
        const displayInitial = (fName || user.email).charAt(0).toUpperCase();
        setInitial(displayInitial);
      }
    };
    getUserData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false); 
    navigate("/login");   
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo-container">
        <FaShoppingBasket className="animated-logo" />
        <h2>Grocify</h2>
      </Link>

      {/* --- नेव्हिगेशन लिंक्स सेक्शन --- */}
      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/products" className={location.pathname === "/products" ? "active" : ""}>Products</Link>
        <Link to="/categories" className={location.pathname === "/categories" ? "active" : ""}>Categories</Link>
        <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About Us</Link>
        
        {/* 🚀 🔴 फक्त ॲडमिनलाच दिसणारे बटण 🔴 🚀 */}
        {userRole === 'admin' && (
          <Link to="/admin" style={{ background: "#ff9800", color: "white", padding: "6px 12px", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", display: "flex", alignItems: "center", gap: "5px", marginLeft: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.2)" }}>
            <FaUserShield /> Admin Panel
          </Link>
        )}
      </div>

      <div className="nav-actions">
        {/* --- कार्ट आयकॉन आणि काऊंट बॅज --- */}
        <Link to="/cart" className="cart-icon-container" style={{ position: "relative" }}>
          <FaShoppingCart className="cart-icon" />
          {/* 🔴 Cart Count 🔴 */}
          {cartCount > 0 && (
            <span style={{ position: "absolute", top: "-8px", right: "-12px", background: "#ff3b30", color: "white", borderRadius: "50%", padding: "2px 6px", fontSize: "12px", fontWeight: "bold" }}>
              {cartCount}
            </span>
          )}
        </Link>

        {/* --- युजर प्रोफाइल इनिशियल (Clickable) --- */}
        <div className="profile-wrapper" style={{ position: "relative" }}>
          <div 
            className="user-initial-avatar" 
            onClick={() => setShowDropdown(!showDropdown)} 
            style={{ cursor: "pointer", background: "#fff", color: "#4CAF50", width: "35px", height: "35px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", fontSize: "18px" }}
          >
            {initial}
          </div>

          {/* --- प्रोफाइल ड्रॉपडाऊन बॉक्स --- */}
          {showDropdown && (
            <div className="profile-dropdown" style={{ position: "absolute", top: "50px", right: "0", background: "white", color: "#333", borderRadius: "10px", boxShadow: "0 5px 15px rgba(0,0,0,0.2)", width: "220px", zIndex: 100 }}>
              <div className="dropdown-header" style={{ padding: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
                <div className="large-avatar" style={{ background: "#4CAF50", color: "white", width: "40px", height: "40px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold", fontSize: "20px" }}>
                  {initial}
                </div>
                <div className="user-details" style={{ overflow: "hidden" }}>
                  <h4 style={{ margin: "0 0 5px 0", fontSize: "14px" }}>
                    {userData.firstName ? `${userData.firstName} ${userData.lastName}` : "User"}
                  </h4>
                  <p style={{ margin: 0, fontSize: "12px", color: "#666", display: "flex", alignItems: "center", gap: "5px" }}>
                    <FaEnvelope size={10} /> <span style={{ textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>{userData.email}</span>
                  </p>
                </div>
              </div>
              <hr style={{ margin: 0, border: "0.5px solid #eee" }} />
              
              <ul className="dropdown-menu" style={{ listStyle: "none", padding: "10px 0", margin: 0 }}>
                {/* 🔴 नवीन My Orders ची लिंक 🔴 */}
                <li onClick={() => {navigate("/my-orders"); setShowDropdown(false);}} style={{ padding: "10px 15px", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", transition: "0.3s" }} onMouseOver={(e) => e.currentTarget.style.background = "#f5f5f5"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                  <FaShoppingBag className="menu-icon" color="#ff9800" /> My Orders
                </li>
                
                <li onClick={() => {navigate("/edit-profile"); setShowDropdown(false);}} style={{ padding: "10px 15px", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", transition: "0.3s" }} onMouseOver={(e) => e.currentTarget.style.background = "#f5f5f5"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                  <FaUserEdit className="menu-icon" color="#4CAF50" /> Edit Profile
                </li>
                
                <li onClick={handleLogout} className="logout-item" style={{ padding: "10px 15px", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", color: "red", transition: "0.3s" }} onMouseOver={(e) => e.currentTarget.style.background = "#ffeeee"} onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                  <FaSignOutAlt className="menu-icon" /> Sign Out
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;