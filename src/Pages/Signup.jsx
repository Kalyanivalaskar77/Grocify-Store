import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser, FaCheckCircle, FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { supabase } from "../supabaseClient";
import "./Login.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "", 
    password: "",
    confirmPassword: ""
  });
  
  const [step, setStep] = useState(1); 
  const [enteredOtp, setEnteredOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔥 १. WhatsApp वर इंग्रजीत OTP पाठवण्याचे १००% काम करणारे फंक्शन
  const handleSendOTP = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match! ❌");
      return;
    }

    if (formData.phone.length < 10) {
      alert("Please enter a valid WhatsApp number! 📱");
      return;
    }

    // 4 अंकी Random OTP तयार करणे
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);

    // WhatsApp नंबर फॉरमॅट करून लिंक बनवणे
    const formattedPhone = formData.phone.startsWith("91") ? formData.phone : `91${formData.phone}`;
    
    // 🚀 WhatsApp Message in English 
    const message = `*Grocify Verification* 🥦\n\nHello ${formData.firstName}!\nYour OTP to create a Grocify account is: *${newOtp}*\n\nPlease do not share this OTP with anyone.`;
    
    // 🟢 एकदम सेफ आणि खात्रीशीर पद्धत (New Tab मध्ये उघडेल, ब्लॉक होणार नाही)
    const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    
    alert(`OTP is sent to your WhatsApp number ${formData.phone}! Please check.`);
    setStep(2); // OTP टाकण्याच्या स्क्रीनवर जा
  };

  // 🔥 २. OTP तपासून डेटाबेसमध्ये अकाउंट बनवणारे फंक्शन
  const handleVerifyAndSignup = async (e) => {
    e.preventDefault();

    if (enteredOtp !== generatedOtp) {
      alert("❌ चुकीचा OTP! कृपया पुन्हा तपासा.");
      return;
    }

    setLoading(true);

    try {
      // 🔹 Supabase मध्ये युजर रजिस्टर करणे
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone
          }
        }
      });

      if (error) {
        alert("Signup Error: " + error.message);
      } else {

        // 🔥 ADMIN CHECK LOGIC
        const role =
          formData.email === "kalyanivalaskar260905@gmail.com"
            ? "admin"
            : "customer";

        // 🔥 Save in profiles table
        if (data.user) {
          const { error: profileError } = await supabase
            .from("profiles")
            .insert([
              {
                id: data.user.id,
                email: formData.email,
                role: role,
              },
            ]);

          if (profileError) {
            console.error("Profile Error:", profileError.message);
          }
        }

        setIsSuccess(true);
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animated-login-page">
      
      <div className="floating-background" style={{ zIndex: 0 }}>
        <span className="float-item i-1">🍎</span>
        <span className="float-item i-2">🥦</span>
        <span className="float-item i-3">🛒</span>
        <span className="float-item i-4">🥕</span>
        <span className="float-item i-5">🍌</span>
        <span className="float-item i-6">🥛</span>
      </div>

      <div className="login-card-wrapper" style={{ zIndex: 10, position: 'relative' }}>
        
        {!isSuccess ? (
          <div className="fun-login-card signup-card-animate">
            <div className="login-header">
              <h1>Create Account ✨</h1>
              <p>Join <span className="brand-highlight">Grocify</span> for fresh deals!</p>
            </div>

            {/* --- STEP 1: Registration Form --- */}
            {step === 1 && (
              <form onSubmit={handleSendOTP} className="fun-form">
                
                <div className="name-row" style={{ display: 'flex', gap: '10px' }}>
                  <div className="fun-input-group">
                    <FaUser className="input-icon" />
                    <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
                  </div>
                  <div className="fun-input-group">
                    <FaUser className="input-icon" />
                    <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
                  </div>
                </div>

                <div className="fun-input-group">
                  <FaPhoneAlt className="input-icon" />
                  <input type="tel" name="phone" placeholder="WhatsApp Number" value={formData.phone} onChange={handleChange} required />
                </div>

                <div className="fun-input-group">
                  <FaEnvelope className="input-icon" />
                  <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="fun-input-group">
                  <FaLock className="input-icon" />
                  <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                </div>

                <div className="fun-input-group">
                  <FaLock className="input-icon" />
                  <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required />
                </div>

                <button type="submit" className="fun-login-btn">
                  Send OTP via WhatsApp 📲
                </button>
              </form>
            )}

            {/* --- STEP 2: OTP Verification Form --- */}
            {step === 2 && (
              <form onSubmit={handleVerifyAndSignup} className="fun-form">
                <div style={{ textAlign: "center", marginBottom: "15px" }}>
                  <FaCheckCircle size={40} color="#4CAF50" />
                  <h3 style={{ marginTop: "10px" }}>Verify WhatsApp</h3>
                  <p style={{ fontSize: "14px", color: "#666" }}>Enter the 4-digit OTP sent to {formData.phone}</p>
                </div>

                <div className="fun-input-group" style={{ justifyContent: "center" }}>
                  <input 
                    type="text" 
                    placeholder="Enter 4-Digit OTP" 
                    value={enteredOtp} 
                    onChange={(e) => setEnteredOtp(e.target.value)} 
                    maxLength="4"
                    style={{ textAlign: "center", fontSize: "20px", letterSpacing: "5px", fontWeight: "bold" }}
                    required 
                  />
                </div>

                <button type="submit" className="fun-login-btn" disabled={loading}>
                  {loading ? "Creating Account... ⏳" : "Verify & Create Account ✅"}
                </button>

                <p style={{ textAlign: "center", marginTop: "15px", cursor: "pointer", color: "#ff9800", fontWeight: "bold" }} onClick={() => setStep(1)}>
                  Wrong Number? Go Back
                </p>
              </form>
            )}

            {step === 1 && (
              <p className="signup-note">
                Already have an account? <Link to="/login">Login here</Link>
              </p>
            )}
          </div>
        ) : (
          /* --- SUCCESS CARD --- */
          <div className="fun-login-card success-card-pop">
            <div className="success-icon-box">
                <FaCheckCircle className="check-icon-animate" />
            </div>
            <h1>Welcome, {formData.firstName}! 🎉</h1>
            <p>Your account is verified and successfully created! 🥳</p>
            
            <button className="fun-login-btn success-btn" onClick={() => navigate("/login")}>
              Go to Login <FaArrowRight style={{ marginLeft: '10px' }} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Signup;