import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "./firebase";
import { ref, onValue, update } from "firebase/database";

const StaffView = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [highlightedOrder, setHighlightedOrder] = useState(null);

  useEffect(() => {
    const ordersRef = ref(db, "orders");
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val() || {};
      const ordersList = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
      setOrders(ordersList);

      if (ordersList.length > 0) {
        setHighlightedOrder(ordersList[0].id);
        setTimeout(() => setHighlightedOrder(null), 1500);
      }
    });

    return () => unsubscribe(); // cleanup
  }, []);

  const nextStatus = (id, currentStatus) => {
    let newStatus = currentStatus;
    if (currentStatus === "Pending") newStatus = "Preparing";
    else if (currentStatus === "Preparing") newStatus = "Served";
    else if (currentStatus === "Served") newStatus = "Served"; // stop at Served

    const orderRef = ref(db, `orders/${id}`);
    update(orderRef, { status: newStatus });
  };

  const sortedOrders = [...orders]
    .filter((o) => o.status !== "Completed")
    .sort((a, b) => {
      const orderRank = { Pending: 0, Preparing: 1, Served: 2 };
      return orderRank[a.status] - orderRank[b.status];
    });

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={() => navigate("/")}
        style={{
          backgroundColor: "#3498db",
          color: "#fff",
          padding: "10px 20px",
          borderRadius: "10px",
          border: "none",
          fontWeight: "bold",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ⬅ Back to Menu
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {sortedOrders.length === 0 && <p>No orders yet.</p>}

        {sortedOrders.map((order) => (
          <div
            key={order.id}
            style={{
              width: "260px",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
              transition: "transform 0.3s, box-shadow 0.3s, backgroundColor 0.5s",
              cursor: "pointer",
              textAlign: "left",
              backgroundColor: highlightedOrder === order.id ? "#ffffcc" : "#fff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.15)";
            }}
          >
            <h3 style={{ marginBottom: "10px", fontSize: "1.2rem", color: "#333" }}>
              👤 {order.client}
            </h3>
            <p style={{ marginBottom: "5px" }}>
              <strong>🍔 Items:</strong>{" "}
              {order.items.map((i) => `${i.name} x${i.quantity || 1}`).join(", ")}
            </p>
            <p style={{ marginBottom: "5px" }}>
              <strong>💰 Total:</strong> ₹
              {order.items.reduce((sum, i) => sum + i.price * (i.quantity || 1), 0)}
            </p>
            <p style={{ marginBottom: "5px" }}>
              <strong>📌 Status:</strong>{" "}
              <span
                style={{
                  color:
                    order.status === "Pending"
                      ? "#e74c3c"
                      : order.status === "Preparing"
                      ? "#f39c12"
                      : "#3498db",
                  fontWeight: "bold",
                }}
              >
                {order.status}
              </span>
            </p>
            <p style={{ marginBottom: "10px", fontSize: "0.85rem", color: "#555" }}>
              🕒 {order.time} on {order.date}
            </p>
            {order.status !== "Served" && (
              <button
                onClick={() => nextStatus(order.id, order.status)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "#3498db",
                  color: "#fff",
                  fontWeight: "bold",
                  width: "100%",
                }}
              >
                🔄 Next Status
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffView;
