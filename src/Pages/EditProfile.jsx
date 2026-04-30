import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { FaUser, FaPhoneAlt, FaLock, FaSave, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    password: "" // पासवर्ड बदलण्यासाठी (ऐच्छिक)
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  // १. पेज लोड झाल्यावर जुनी माहिती फॉर्ममध्ये भरणे
  useEffect(() => {
    const fetchUserData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setFormData({
          firstName: user.user_metadata?.first_name || "",
          lastName: user.user_metadata?.last_name || "",
          phone: user.user_metadata?.phone || "",
          password: ""
        });
      }
    };
    fetchUserData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // २. नवीन माहिती डेटाबेसमध्ये सेव्ह करणे
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");

    try {
      // नाव आणि नंबर अपडेट करण्यासाठी
      const updates = {
        data: {
          first_name: formData.firstName,
          last_name: formData.lastName,
          phone: formData.phone,
        }
      };

      // जर युजरने नवीन पासवर्ड टाकला असेल तर तो पण अपडेट करा
      if (formData.password.trim() !== "") {
        updates.password = formData.password;
      }

      const { error } = await supabase.auth.updateUser(updates);

      if (error) throw error;

      setSuccessMsg("Profile updated! Redirecting to products... 🎉");
      
      // 🔴 दीड सेकंद थांबून थेट Products पेजवर पाठवणे 
      setTimeout(() => {
        navigate("/products");
      }, 1500); 

    } catch (error) {
      alert("Error updating profile: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "0 auto", minHeight: "70vh" }}>
      <div style={{ background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
        <h2 style={{ textAlign: "center", color: "#4CAF50", marginBottom: "20px" }}>Edit Profile ✏️</h2>
        
        {successMsg && (
          <div style={{ background: "#e8f5e9", color: "#4CAF50", padding: "10px", borderRadius: "8px", textAlign: "center", marginBottom: "20px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
            <FaCheckCircle /> {successMsg}
          </div>
        )}

        <form onSubmit={handleUpdateProfile} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          
          <div style={{ display: "flex", gap: "10px" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", background: "#f5f5f5", padding: "10px", borderRadius: "8px" }}>
              <FaUser style={{ color: "#888", marginRight: "10px" }} />
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" required style={{ border: "none", background: "transparent", outline: "none", width: "100%" }} />
            </div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", background: "#f5f5f5", padding: "10px", borderRadius: "8px" }}>
              <FaUser style={{ color: "#888", marginRight: "10px" }} />
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required style={{ border: "none", background: "transparent", outline: "none", width: "100%" }} />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", background: "#f5f5f5", padding: "10px", borderRadius: "8px" }}>
            <FaPhoneAlt style={{ color: "#888", marginRight: "10px" }} />
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="WhatsApp Number" required style={{ border: "none", background: "transparent", outline: "none", width: "100%" }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", background: "#f5f5f5", padding: "10px", borderRadius: "8px" }}>
            <FaLock style={{ color: "#888", marginRight: "10px" }} />
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="New Password (Leave blank to keep current)" style={{ border: "none", background: "transparent", outline: "none", width: "100%" }} />
          </div>

          <button type="submit" disabled={loading} style={{ background: "#ff9800", color: "white", padding: "12px", borderRadius: "8px", border: "none", fontWeight: "bold", fontSize: "16px", cursor: "pointer", display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginTop: "10px" }}>
            {loading ? "Saving... ⏳" : <><FaSave /> Save Changes</>}
          </button>
          
          <button type="button" onClick={() => navigate(-1)} style={{ background: "transparent", color: "#666", padding: "10px", border: "none", cursor: "pointer", textDecoration: "underline" }}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;