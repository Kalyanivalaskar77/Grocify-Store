import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { FaClock, FaBox, FaTruck, FaCheckCircle, FaShoppingBag } from "react-icons/fa";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔴 ट्रॅकिंग स्टेजेस 🔴
  const statuses = [
    { label: "Placed", status: "Pending", icon: <FaClock /> },
    { label: "Packed", status: "Packed", icon: <FaBox /> },
    { label: "Shipped", status: "Shipped", icon: <FaTruck /> },
    { label: "Delivered", status: "Delivered", icon: <FaCheckCircle /> }
  ];

  useEffect(() => {
    const fetchMyOrders = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .eq("user_email", user.email)
          .order("created_at", { ascending: false });

        if (error) console.error(error.message);
        if (data) setOrders(data);
      }
      setLoading(false);
    };

    fetchMyOrders();

    // रियल-टाइम अपडेट्ससाठी (जेव्हा ॲडमिन स्टेटस बदलेल तेव्हा इथे आपोआप अपडेट होईल)
    const subscription = supabase
      .channel('my_orders_tracking')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'orders' }, fetchMyOrders)
      .subscribe();

    return () => { supabase.removeChannel(subscription); };
  }, []);

  const getStatusIndex = (currentStatus) => {
    const index = statuses.findIndex(s => s.status === currentStatus);
    return index === -1 ? 0 : index;
  };

  return (
    <div style={{ padding: "30px", maxWidth: "850px", margin: "0 auto", minHeight: "80vh" }}>
      <h2 style={{ textAlign: "center", color: "#4CAF50", marginBottom: "40px" }}>
        <FaShoppingBag /> My Orders & Live Tracking
      </h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>Checking order status... ⏳</p>
      ) : orders.length === 0 ? (
        <div style={{ textAlign: "center", color: "#999" }}>
          <h3>No orders yet!</h3>
          <p>Go to products and order something fresh.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {orders.map((order) => {
            const currentIndex = getStatusIndex(order.status);
            
            return (
              <div key={order.id} style={{ background: "white", padding: "25px", borderRadius: "15px", boxShadow: "0 8px 20px rgba(0,0,0,0.08)", border: "1px solid #eee" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
                  <span style={{ fontWeight: "bold", fontSize: "14px", color: "#555" }}>Order #{order.id.substring(0, 8).toUpperCase()}</span>
                  <span style={{ color: "#888", fontSize: "13px" }}>{new Date(order.created_at).toLocaleDateString()}</span>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <p style={{ margin: "5px 0", fontSize: "15px" }}><strong>Items:</strong> {order.order_items.join(", ")}</p>
                  <p style={{ margin: "5px 0", fontSize: "16px", color: "#4CAF50", fontWeight: "bold" }}>Total: ₹{order.total_amount}</p>
                </div>

                {/* --- 🚀 LIVE PROGRESS BAR UI 🚀 --- */}
                <div style={{ marginTop: "40px", marginBottom: "20px", display: "flex", justifyContent: "space-between", position: "relative" }}>
                  
                  {/* Gray Background Line */}
                  <div style={{ position: "absolute", top: "17px", left: "10%", right: "10%", height: "4px", background: "#f0f0f0", zIndex: 0 }}></div>
                  
                  {/* Green Progress Line */}
                  <div style={{ 
                    position: "absolute", top: "17px", left: "10%", 
                    width: `${(currentIndex / (statuses.length - 1)) * 80}%`, 
                    height: "4px", background: "#4CAF50", zIndex: 0, transition: "width 0.8s ease-in-out" 
                  }}></div>

                  {statuses.map((s, index) => (
                    <div key={index} style={{ zIndex: 1, textAlign: "center", width: "20%" }}>
                      <div style={{ 
                        width: "35px", height: "35px", borderRadius: "50%", margin: "0 auto",
                        background: index <= currentIndex ? "#4CAF50" : "#fff",
                        color: index <= currentIndex ? "#fff" : "#ccc",
                        border: index <= currentIndex ? "2px solid #4CAF50" : "2px solid #eee",
                        display: "flex", justifyContent: "center", alignItems: "center",
                        fontSize: "16px", transition: "0.5s ease"
                      }}>
                        {s.icon}
                      </div>
                      <p style={{ 
                        fontSize: "11px", marginTop: "10px", fontWeight: index <= currentIndex ? "bold" : "normal", 
                        color: index <= currentIndex ? "#333" : "#aaa" 
                      }}>
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;