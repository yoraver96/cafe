import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Menu = ({ items = [], cart = [], onAddToCart, onRemoveFromCart, onPlaceOrder }) => {
  const [popupImg, setPopupImg] = useState(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);

  const navigate = useNavigate();

  const cardStyle = {
    backgroundColor: "#fff",
    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
    borderRadius: "15px",
    padding: "15px",
    textAlign: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    color: "#333",
    width: "100%",
    maxWidth: "240px",
  };

  const imgStyle = {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
    transition: "transform 0.3s",
  };

  const handleOrderSubmit = () => {
    if (!clientName.trim()) {
      alert("Client name is required!");
      return;
    }
    onPlaceOrder(clientName.trim(), clientPhone.trim());
    setClientName("");
    setClientPhone("");
    setShowOrderForm(false);
    setShowConfirmation(true);

    setTimeout(() => {
      setShowConfirmation(false);
    }, 2000); // confirmation visible for 2 seconds
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {/* Menu Grid */}
      <div
        style={{
          flex: 3,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          justifyItems: "center",
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.15)";
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={imgStyle}
              onClick={() => setPopupImg(item.image)}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "5px" }}>
              {item.name}
            </div>
            <div style={{ color: "#4caf50", fontWeight: "bold", marginBottom: "10px" }}>
              ₹{item.price}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                style={{
                  backgroundColor: "#f8b400",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 12px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  margin: "5px",
                  transition: "0.3s",
                  color: "#fff",
                  width: "calc(50% - 10px)",
                }}
                onClick={() => onAddToCart(item)}
              >
                ➕ Add
              </button>
              <button
                style={{
                  backgroundColor: "#e74c3c",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 12px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  margin: "5px",
                  transition: "0.3s",
                  color: "#fff",
                  width: "calc(50% - 10px)",
                }}
                onClick={() => onRemoveFromCart(item.name)}
              >
                ❌ Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Sticky Cart */}
      {cart.length > 0 && (
        <div
          style={{
            flex: 1,
            position: "sticky",
            top: "80px",
            maxHeight: "75vh",
            overflowY: "auto",
            padding: "15px",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "15px" }}>🛒 Your Cart</h2>
          {cart.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: "10px",
                borderRadius: "10px",
                backgroundColor: "#f8f8f8",
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transform: "scale(1)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              <div>
                <p style={{ margin: "3px 0", fontWeight: "bold" }}>
                  {item.name} {item.quantity > 1 && `x${item.quantity}`}
                </p>
                <p style={{ margin: "3px 0", color: "#4caf50", fontWeight: "bold" }}>
                  ₹{item.price * item.quantity}
                </p>
              </div>
              <button
                style={{
                  backgroundColor: "#e74c3c",
                  border: "none",
                  borderRadius: "50%",
                  color: "#fff",
                  cursor: "pointer",
                  padding: "5px 8px",
                  fontSize: "0.8rem",
                }}
                onClick={() => onRemoveFromCart(item.name)}
              >
                ❌
              </button>
            </div>
          ))}

          <div
            style={{
              fontWeight: "bold",
              fontSize: "1.1rem",
              marginTop: "10px",
              color: "#333",
              textAlign: "center",
            }}
          >
            Total: ₹{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
          </div>

          <button
            onClick={() => setShowOrderForm(true)}
            style={{
              width: "100%",
              marginTop: "15px",
              padding: "12px 0",
              backgroundColor: "#2ecc71",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            ✅ Place Order
          </button>
        </div>
      )}

      {/* Order Form Popup */}
      {showOrderForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "30px",
              borderRadius: "15px",
              width: "90%",
              maxWidth: "400px",
              textAlign: "center",
              boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
            }}
          >
            <h2 style={{ marginBottom: "20px" }}>Enter Your Details</h2>
            <input
              type="text"
              placeholder="Your Name (required)"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
              }}
            />
            <input
              type="text"
              placeholder="Phone Number (optional)"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={handleOrderSubmit}
                style={{
                  backgroundColor: "#2ecc71",
                  color: "#fff",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                ✅ Place Order
              </button>
              <button
                onClick={() => setShowOrderForm(false)}
                style={{
                  backgroundColor: "#e74c3c",
                  color: "#fff",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                ❌ Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Animation */}
      {showConfirmation && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1100,
            animation: "fadeIn 0.5s",
          }}
        >
          <div
            style={{
              backgroundColor: "#2ecc71",
              color: "#fff",
              padding: "30px 50px",
              borderRadius: "20px",
              fontSize: "1.5rem",
              fontWeight: "bold",
              textAlign: "center",
              boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
              animation: "bounce 0.5s",
            }}
          >
            ✅ Order Placed!
          </div>
        </div>
      )}

      {/* Popup Image */}
      {popupImg && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
          onClick={() => setPopupImg(null)}
        >
          <img
            src={popupImg}
            alt="popup"
            style={{ maxWidth: "80%", maxHeight: "80%", borderRadius: "12px" }}
          />
        </div>
      )}

      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0 }
            100% { opacity: 1 }
          }
          @keyframes bounce {
            0% { transform: scale(0.7); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
};

export default Menu;
