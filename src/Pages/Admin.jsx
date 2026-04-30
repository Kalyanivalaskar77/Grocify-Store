import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { FaTrash, FaUser, FaMapMarkerAlt } from "react-icons/fa";

const Admin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const subscription = supabase
      .channel('admin_orders_live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchOrders)
      .subscribe();

    return () => { supabase.removeChannel(subscription); };
  }, []);

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching orders:", error.message);
    else setOrders(data);
    setLoading(false);
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const { error } = await supabase
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);

      if (error) throw error;
      alert(`Status updated to: ${newStatus} ✅`);
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  // 🔴 तुझ्या स्क्रीनशॉटनुसार परफेक्ट स्टेटस मॅपिंग 🔴
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return { bg: "#fff3e0", color: "#ff9800", label: "Pending ⏳" };
      case "Packed":
        return { bg: "#e3f2fd", color: "#2196f3", label: "Packed 📦" };
      case "Shipped":
      case "Dispatched": // जुन्या "Dispatched" ला पण "Shipped" चं डिझाईन देईल
        return { bg: "#f3e5f5", color: "#9c27b0", label: "Shipped 🚚" };
      case "Delivered":
        return { bg: "#e8f5e9", color: "#4CAF50", label: "Delivered ✅" };
      default:
        return { bg: "#f5f5f5", color: "#777", label: status };
    }
  };

  const deleteOrder = async (id) => {
    if (window.confirm("Are you sure?")) {
      await supabase.from("orders").delete().eq("id", id);
      fetchOrders();
    }
  };

  return (
    <div style={{ padding: "30px", background: "#f8f9fa", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Admin Dashboard 📦</h2>
      
      {loading ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        <div style={{ overflowX: "auto", borderRadius: "10px", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
            <thead style={{ background: "#4CAF50", color: "white" }}>
              <tr>
                <th style={{ padding: "15px", textAlign: "left" }}>Customer</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Items</th>
                <th style={{ padding: "15px" }}>Total</th>
                <th style={{ padding: "15px" }}>Live Status</th>
                <th style={{ padding: "15px" }}>Update</th>
                <th style={{ padding: "15px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const statusInfo = getStatusStyle(order.status);
                return (
                  <tr key={order.id} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "15px" }}>
                      <div style={{ fontWeight: "bold" }}><FaUser /> {order.customer_name}</div>
                      <div style={{ fontSize: "12px", color: "#777" }}><FaMapMarkerAlt /> {order.delivery_address}</div>
                    </td>
                    <td style={{ padding: "15px", fontSize: "13px" }}>{order.order_items.join(", ")}</td>
                    <td style={{ padding: "15px", textAlign: "center", fontWeight: "bold" }}>₹{order.total_amount}</td>

                    {/* 🔴 इथे आता इमोजीसह स्टेटस दिसेल 🔴 */}
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      <span style={{ 
                        background: statusInfo.bg, 
                        color: statusInfo.color, 
                        padding: "6px 12px", 
                        borderRadius: "20px", 
                        fontSize: "12px", 
                        fontWeight: "bold",
                        display: "inline-block"
                      }}>
                        {statusInfo.label}
                      </span>
                    </td>
                    
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      <select 
                        value={order.status === "Dispatched" ? "Shipped" : order.status} 
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        style={{ padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
                      >
                        <option value="Pending">Pending ⏳</option>
                        <option value="Packed">Packed 📦</option>
                        <option value="Shipped">Shipped 🚚</option>
                        <option value="Delivered">Delivered ✅</option>
                      </select>
                    </td>

                    <td style={{ padding: "15px", textAlign: "center" }}>
                      <button onClick={() => deleteOrder(order.id)} style={{ background: "#ff5252", color: "white", border: "none", padding: "8px", borderRadius: "5px", cursor: "pointer" }}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;