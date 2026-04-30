import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTrashAlt, FaPlus, FaMinus, FaArrowLeft, FaCheckCircle, FaShoppingBag, FaMotorcycle, FaMapMarkerAlt, FaPhoneAlt, FaUser, FaMapPin } from "react-icons/fa";
import { supabase } from "../supabaseClient"; 
import "./Cart.css"; 

const Cart = ({ cart, setCart }) => {
  const [step, setStep] = useState(1); 
  const navigate = useNavigate();

  // 🟢 फॉर्मच्या डेटासाठी State
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState(""); // 🔴 नवीन Pincode State
  const [isPincodeValid, setIsPincodeValid] = useState(null); // Pincode बरोबर आहे की नाही
  const [loading, setLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState("cod"); 

  // 🔴 आपण ज्या पिनकोडवर डिलिव्हरी देतो त्यांची लिस्ट (तू यात बदल करू शकतोस)
  const allowedPincodes = ["425001", "425002", "425003", "425306", "425309"]; 

  // प्रॉडक्ट्स एकत्र करणे आणि किंमत काढणे
  const cartItems = [];
  cart.forEach((item) => {
    const existingItem = cartItems.find((i) => i.id === item.id);
    if (existingItem) { existingItem.quantity += 1; } 
    else { cartItems.push({ ...item, quantity: 1 }); }
  });

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryFee = totalAmount > 500 ? 0 : 50; 
  const finalTotal = totalAmount + (totalAmount > 0 ? deliveryFee : 0);

  const handleAddOne = (product) => {
    const { quantity, ...originalProduct } = product; 
    setCart([...cart, originalProduct]);
  };

  const handleRemoveOne = (productId) => {
    const index = cart.findIndex((item) => item.id === productId);
    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const handleDeleteAll = (productId) => { 
    setCart(cart.filter((item) => item.id !== productId)); 
  };

  // 🔴 पिनकोड चेक करणारे फंक्शन
  const checkPincode = () => {
    if (pincode.length !== 6) {
      alert("Please enter a valid 6-digit Pincode.");
      return;
    }
    if (allowedPincodes.includes(pincode)) {
      setIsPincodeValid(true);
    } else {
      setIsPincodeValid(false);
    }
  };

  // 🟢 1. Supabase मध्ये डेटा सेव्ह करणारे अपडेटेड फंक्शन
  const saveOrderToDatabase = async (transactionId) => {
    const simpleOrderItems = cartItems.map(item => `${item.name} (Qty: ${item.quantity})`);
    const fullAddress = `${address}, Pincode: ${pincode}`; // पत्त्यासोबत पिनकोड जोडला

    try {
      const { data: { user } } = await supabase.auth.getUser();
      const userEmail = user?.email || "guest";

      const { error } = await supabase
        .from('orders')
        .insert([
          { 
            customer_name: customerName, 
            phone_number: phone,            
            delivery_address: fullAddress,      
            total_amount: finalTotal,
            order_items: simpleOrderItems,  
            payment_mode: paymentMode, 
            transaction_id: transactionId, 
            status: 'Pending',
            user_email: userEmail 
          }
        ]);

      if (error) throw error;

      setStep(3); 
      setTimeout(() => { setCart([]); }, 1500); 

    } catch (err) {
      console.error("Order Error:", err.message);
      alert("ऑर्डर प्लेस करताना चूक झाली: " + err.message);
    } finally {
      setLoading(false); 
    }
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!isPincodeValid) {
      alert("Please verify your Pincode first!");
      return;
    }

    setLoading(true); 

    if (paymentMode === "cod") {
      await saveOrderToDatabase("N/A");
    } else {
      const res = await loadRazorpayScript();
      if (!res) {
        alert("Razorpay लोड होण्यात अडचण आली. तुमचे इंटरनेट तपासा.");
        setLoading(false);
        return;
      }

      const options = {
        key: "rzp_test_SjLIHwFF6VZuxR", 
        amount: finalTotal * 100, 
        currency: "INR",
        name: "Grocify",
        description: "Fresh Groceries Order",
        image: "https://cdn-icons-png.flaticon.com/512/1161/1161388.png", 
        handler: async function (response) {
          alert(`Payment Successful! Transaction ID: ${response.razorpay_payment_id}`);
          await saveOrderToDatabase(response.razorpay_payment_id);
        },
        prefill: { name: customerName, contact: phone },
        theme: { color: "#4CAF50" },
        modal: { ondismiss: function () { setLoading(false); } }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on('payment.failed', function (response) {
        alert("Payment Failed: " + response.error.description);
        setLoading(false);
      });
      paymentObject.open(); 
    }
  };

  return (
    <div className="fun-cart-page">
      <div className="cart-floating-bg">
        <span className="cart-float-item cf-1">🥦</span><span className="cart-float-item cf-2">🍎</span>
        <span className="cart-float-item cf-3">🥕</span><span className="cart-float-item cf-4">🍇</span>
        <span className="cart-float-item cf-5">🍞</span><span className="cart-float-item cf-6">🛒</span>
      </div>

      {cart.length === 0 && step === 1 ? (
        <div className="fun-empty-cart">
          <div className="floating-bag"><FaShoppingBag className="empty-icon" /><span className="sad-face">🥺</span></div>
          <h2>Your basket is feeling lonely!</h2>
          <p>Add some fresh veggies and fruits to make it happy.</p>
          <Link to="/products" className="fun-btn bounce-btn">Let's Go Shopping 🛒</Link>
        </div>
      ) : (
        <>
          {step === 1 && (
            <div className="fun-cart-layout">
              <div className="fun-items-section">
                <div className="cart-header-title"><h2>My Basket 🧺</h2><span className="item-count">{cart.length} items</span></div>
                <div className="cart-items-wrapper">
                  {cartItems.map((item) => (
                    <div key={item.id} className="fun-cart-item">
                      <div className="item-img-box"><img src={item.image} alt={item.name} /></div>
                      <div className="item-info"><h3>{item.name}</h3><span className="price-tag">₹{item.price}</span></div>
                      <div className="fun-qty-controls">
                        <button onClick={() => handleRemoveOne(item.id)}><FaMinus /></button>
                        <span className="qty-num">{item.quantity}</span>
                        <button onClick={() => handleAddOne(item)}><FaPlus /></button>
                      </div>
                      <div className="item-total-price">₹{item.price * item.quantity}</div>
                      <button className="fun-delete-btn" onClick={() => handleDeleteAll(item.id)}><FaTrashAlt /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="fun-summary-section">
                <h3>Order Summary 📝</h3>
                <div className="summary-card">
                  <div className="sum-row"><span>Items Total</span><span>₹{totalAmount}</span></div>
                  <div className="sum-row delivery"><span><FaMotorcycle /> Delivery</span><span>{deliveryFee === 0 ? <span className="free-tag">FREE 🎉</span> : `₹${deliveryFee}`}</span></div>
                  <hr className="dashed-line" />
                  <div className="sum-row grand-total"><span>Total</span><span>₹{finalTotal}</span></div>
                </div>
                <button className="fun-btn bounce-btn proceed-btn" onClick={() => setStep(2)}>Proceed to Checkout 🚀</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="fun-checkout-container">
              <button className="back-link" onClick={() => setStep(1)}><FaArrowLeft /> Back to Basket</button>
              <div className="checkout-glass-card">
                <h2>Where should we deliver? 🏡</h2>
                <form onSubmit={handlePlaceOrder} className="fun-checkout-form">
                  <div className="form-row">
                    <div className="fun-input-group"><FaUser className="input-icon" /><input type="text" required placeholder="Full Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} /></div>
                    <div className="fun-input-group"><FaPhoneAlt className="input-icon" /><input type="tel" required placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
                  </div>
                  
                  {/* 🔴 Pincode Checker UI */}
                  <div className="form-row" style={{ alignItems: "center", display: "flex", gap: "10px" }}>
                    <div className="fun-input-group" style={{ flex: 1, margin: 0 }}>
                      <FaMapPin className="input-icon" />
                      <input type="text" maxLength="6" required placeholder="Enter 6-Digit Pincode" value={pincode} onChange={(e) => { setPincode(e.target.value); setIsPincodeValid(null); }} />
                    </div>
                    <button type="button" onClick={checkPincode} style={{ background: "#333", color: "white", padding: "12px 15px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold" }}>
                      Check
                    </button>
                  </div>

                  {isPincodeValid === true && <p style={{ color: "#4CAF50", fontWeight: "bold", margin: "-10px 0 10px 0", fontSize: "14px" }}>✅ Delivery is available in your area!</p>}
                  {isPincodeValid === false && <p style={{ color: "#f44336", fontWeight: "bold", margin: "-10px 0 10px 0", fontSize: "14px" }}>🚫 Sorry, we don't deliver to this pincode yet.</p>}

                  <div className="fun-input-group"><FaMapMarkerAlt className="input-icon" /><input type="text" required placeholder="Complete Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} /></div>

                  <div className="payment-options" style={{ margin: "15px 0", background: "rgba(255,255,255,0.5)", padding: "10px", borderRadius: "8px" }}>
                    <p style={{ fontWeight: "bold", marginBottom: "10px" }}>Payment Mode:</p>
                    <label style={{ marginRight: "20px", cursor: "pointer" }}><input type="radio" value="cod" checked={paymentMode === "cod"} onChange={() => setPaymentMode("cod")} /> 💵 Cash on Delivery</label>
                    <label style={{ cursor: "pointer" }}><input type="radio" value="online" checked={paymentMode === "online"} onChange={() => setPaymentMode("online")} /> 💳 Pay Online (UPI/Card)</label>
                  </div>

                  <button type="submit" className="fun-btn bounce-btn place-order-btn" disabled={loading || isPincodeValid !== true} style={{ opacity: isPincodeValid !== true ? 0.5 : 1, cursor: isPincodeValid !== true ? "not-allowed" : "pointer" }}>
                    {loading ? "Processing..." : `Confirm Order • ₹${finalTotal}`}
                  </button>
                </form>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="fun-success-container">
              <FaCheckCircle className="huge-check" />
              <h2>Yay! Order Placed! 🥳</h2>
              <p>Your fresh groceries are getting packed and will reach you soon.</p>
              <button className="fun-btn bounce-btn" onClick={() => { setStep(1); navigate("/"); }}>Shop More</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;