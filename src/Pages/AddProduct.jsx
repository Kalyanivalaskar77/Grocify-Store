import React, { useState } from "react";
// मघाशी बनवलेली supabaseClient फाईल इथे इम्पोर्ट करा (पाथ नीट तपासा)
import { supabase } from "../supabaseClient"; 

const AddProduct = () => {
  // १. युजरने फॉर्ममध्ये भरलेली माहिती साठवण्यासाठी State
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  
  // लोडिंग ॲनिमेशन दाखवण्यासाठी
  const [loading, setLoading] = useState(false);

  // २. जेव्हा युजर 'Add Product' बटन दाबेल तेव्हा हे फंक्शन चालेल
  const handleSubmit = async (e) => {
    e.preventDefault(); // पेज रिफ्रेश होण्यापासून थांबवते
    setLoading(true);

    // ३. Supabase डेटाबेसमध्ये माहिती पाठवणे (Insert करणे)
    const { data, error } = await supabase
      .from('products') // तुझ्या टेबलचे नाव
      .insert([
        { 
          name: name, 
          price: parseFloat(price), // किंमत नंबरमध्ये कन्व्हर्ट केली
          category: category, 
          image: image 
        }
      ]);

    // ४. जर काही चूक झाली किंवा सक्सेस झालं तर मेसेज दाखवणे
    if (error) {
      alert("Error adding product: " + error.message);
    } else {
      alert("Product added successfully! 🎉");
      // फॉर्म यशस्वीरित्या सबमिट झाल्यावर रिकामा करणे
      setName("");
      setPrice("");
      setCategory("");
      setImage("");
    }
    setLoading(false);
  };

  return (
    <div className="add-product-container" style={{ padding: "40px", maxWidth: "500px", margin: "auto" }}>
      <h2>Add New Product</h2>
      
      {/* प्रॉडक्ट ऍड करण्याचा फॉर्म */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        <div>
          <label>Product Name:</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label>Price (₹):</label>
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required 
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label>Category:</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            required
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="">Select Category</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Dairy">Dairy</option>
            <option value="Meat">Meat</option>
          </select>
        </div>

        <div>
          <label>Image URL:</label>
          <input 
            type="text" 
            value={image} 
            onChange={(e) => setImage(e.target.value)} 
            required 
            placeholder="Paste image link here"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: "10px", background: "#ff9900", color: "white", border: "none", cursor: "pointer", fontWeight: "bold" }}
        >
          {loading ? "Adding Product..." : "Add Product"}
        </button>

      </form>
    </div>
  );
};

export default AddProduct;