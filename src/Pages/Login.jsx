import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import { supabase } from "../supabaseClient";
import "./Login.css";

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🔹 १. Supabase Login
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (authError) {
        alert("Login Failed: " + authError.message);
        setLoading(false);
        return;
      }

      if (authData.user) {
        // 🔹 २. डेटाबेसच्या 'profiles' टेबलमधून रोल आणणे
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", authData.user.id)
          .single();

        if (profileError) {
          console.error("Role fetch error:", profileError.message);
          // जर रोल सापडला नाही तरी बेसिक लॉगिन द्या
          setIsLoggedIn(true);
          navigate("/");
          return;
        }

        setIsLoggedIn(true);

        // 🔹 ३. रोलनुसार रिडायरेक्ट करणे
        if (profileData.role === "admin") {
          alert("Welcome Admin 👑");
          navigate("/admin"); 
        } else {
          alert("Welcome back to Grocify! 🍎");
          navigate("/"); 
        }
      }
    } catch (err) {
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animated-login-page">
      
      <div className="floating-background">
        <span className="float-item i-1">🍎</span>
        <span className="float-item i-2">🥦</span>
        <span className="float-item i-3">🛒</span>
        <span className="float-item i-4">🥕</span>
        <span className="float-item i-5">🍌</span>
        <span className="float-item i-6">🥛</span>
        <span className="float-item i-7">🍓</span>
        <span className="float-item i-8">🥩</span>
      </div>

      <div className="login-card-wrapper">
        <div className="fun-login-card">
          
          <div className="login-header">
            <h1>Hello Again! 👋</h1>
            <p>Welcome back to <span className="brand-highlight">Grocify</span></p>
          </div>

          <form onSubmit={handleLogin} className="fun-form">
            
            <div className="fun-input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="fun-input-group">
              <FaLock className="input-icon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-extras">
              <label className="remember-box">
                <input type="checkbox" /> Remember me
              </label>
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit" className="fun-login-btn" disabled={loading}>
              {loading ? "Checking..." : (
                <>
                  Sign In <FaSignInAlt style={{ marginLeft: "8px" }} />
                </>
              )}
            </button>
          </form>

          <p className="signup-note">
            No account yet? <Link to="/signup">Create one now!</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;