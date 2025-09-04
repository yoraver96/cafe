// SalesView.jsx
import React, { useState } from "react";

const SalesView = ({ orders }) => {
  const today = new Date().toLocaleDateString();
  const [tab, setTab] = useState("daily"); // "daily" or "monthly"

  const dailySales = orders.filter((o) => o.date === today);
  const monthlySales = orders.filter(
    (o) => new Date(o.date).getMonth() === new Date().getMonth()
  );

  const calcTotal = (ordersArr) =>
    ordersArr.reduce(
      (sum, order) =>
        sum + order.items.reduce((s, i) => s + (i.quantity ? i.price * i.quantity : i.price), 0),
      0
    );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>📈 Sales Overview</h2>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        {["daily", "monthly"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "10px 20px",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              background: tab === t ? "#2ecc71" : "#bdc3c7",
              color: "#fff",
              transition: "0.3s",
            }}
          >
            {t === "daily" ? "📅 Daily Sale" : "🗓️ Monthly Sale"}
          </button>
        ))}
      </div>

      {/* Daily Sales */}
      {tab === "daily" && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            transition: "all 0.5s ease",
          }}
        >
          {dailySales.length === 0 && <p>No orders today.</p>}
          {dailySales.map((order) => (
            <div
              key={order.id}
              style={{
                width: "260px",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.1)";
              }}
            >
              <h3 style={{ marginBottom: "10px" }}>👤 {order.client}</h3>
              <p style={{ marginBottom: "5px" }}>
                <strong>🍔 Items:</strong>{" "}
                {order.items.map((i) => `${i.name}${i.quantity ? ` x${i.quantity}` : ""}`).join(", ")}
              </p>
              <p style={{ marginBottom: "5px" }}>
                <strong>💰 Total:</strong> ₹
                {order.items.reduce((s, i) => s + (i.quantity ? i.price * i.quantity : i.price), 0)}
              </p>
              <p style={{ marginBottom: "5px", fontSize: "0.85rem", color: "#555" }}>
                🕒 {order.time} on {order.date}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Monthly Sales */}
      {tab === "monthly" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            transition: "all 0.5s ease",
          }}
        >
          <div
            style={{
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            }}
          >
            <h3>🗓️ Monthly Summary</h3>
            <p>
              <strong>Total Orders:</strong> {monthlySales.length}
            </p>
            <p>
              <strong>Total Revenue:</strong> ₹{calcTotal(monthlySales)}
            </p>
            {/* Optional: best-selling item */}
            {monthlySales.length > 0 && (
              <p>
                <strong>Top Item:</strong>{" "}
                {Object.entries(
                  monthlySales
                    .flatMap((o) => o.items)
                    .reduce((acc, i) => {
                      const key = i.name;
                      acc[key] = (acc[key] || 0) + (i.quantity || 1);
                      return acc;
                    }, {})
                )
                  .sort((a, b) => b[1] - a[1])[0][0]}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesView;
