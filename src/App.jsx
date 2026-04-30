import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Components
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

// Pages
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AddProduct from "./Pages/AddProduct";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Categories from "./Pages/Categories";
import CategoryProducts from "./Pages/CategoryProducts";
import Admin from "./Pages/Admin";
import MyOrders from "./Pages/MyOrders";
import EditProfile from "./Pages/EditProfile"; // 🔴 Edit Profile पेज इम्पोर्ट केले

function App() {
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null); 

  useEffect(() => {
    const fetchUserData = async (sessionUser) => {
      if (sessionUser) {
        setIsLoggedIn(true);
        setCurrentUser(sessionUser);

        const { data } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', sessionUser.id)
          .single();
          
        if (data) setUserRole(data.role);

        const savedCart = JSON.parse(localStorage.getItem(`cart_${sessionUser.email}`)) || [];
        setCart(savedCart);
      } else {
        setIsLoggedIn(false);
        setCurrentUser(null);
        setUserRole(null);
        setCart([]);
      }
    };

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      fetchUserData(session?.user);
    };
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        fetchUserData(session?.user);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`cart_${currentUser.email}`, JSON.stringify(cart));
    }
  }, [cart, currentUser]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, qty) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  if (isLoggedIn === null) {
    return <div style={{ textAlign: "center", marginTop: "200px" }}>Loading...</div>;
  }

  return (
    <BrowserRouter>
      {isLoggedIn && (
        <Navbar 
          setIsLoggedIn={setIsLoggedIn} 
          cartCount={cart.length} 
          userRole={userRole} 
        />
      )}

      <div className="content">
        <Routes>
          <Route path="/login" element={isLoggedIn ? <Navigate to="/" /> : <Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/signup" element={isLoggedIn ? <Navigate to="/" /> : <Signup />} />

          <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
          <Route path="/products" element={isLoggedIn ? <Products addToCart={addToCart} /> : <Navigate to="/login" />} />
          <Route path="/cart" element={isLoggedIn ? <Cart cart={cart} setCart={setCart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} /> : <Navigate to="/login" />} />
          <Route path="/categories" element={isLoggedIn ? <Categories /> : <Navigate to="/login" />} />
          <Route path="/category/:name" element={isLoggedIn ? <CategoryProducts addToCart={addToCart} /> : <Navigate to="/login" />} />
          <Route path="/about" element={isLoggedIn ? <About /> : <Navigate to="/login" />} />
          <Route path="/contact" element={isLoggedIn ? <Contact /> : <Navigate to="/login" />} />
          
          <Route path="/my-orders" element={isLoggedIn ? <MyOrders /> : <Navigate to="/login" />} />
          
          {/* 🔴 नवीन Edit Profile Route */}
          <Route path="/edit-profile" element={isLoggedIn ? <EditProfile /> : <Navigate to="/login" />} />
          
          <Route path="/admin" element={isLoggedIn && userRole === 'admin' ? <Admin /> : <Navigate to="/" />} />
          <Route path="/add-product" element={isLoggedIn && userRole === 'admin' ? <AddProduct /> : <Navigate to="/" />} />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>

      {isLoggedIn && <Footer />}
    </BrowserRouter>
  );
}

export default App;