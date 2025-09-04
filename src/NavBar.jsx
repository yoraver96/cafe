import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const [showContact, setShowContact] = useState(false);

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "linear-gradient(90deg, #1f4037, #99f2c8)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
    borderRadius: "0 0 20px 20px",
    marginBottom: "20px",
    color: "#fff",
    flexWrap: "wrap",
  };

  const navButtonStyle = {
    margin: "0 10px",
    padding: "10px 20px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    color: "#fff",
    background: "linear-gradient(90deg, #ff512f, #dd2476)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease",
  };

  const contactStyle = {
    maxHeight: showContact ? "100px" : "0",
    overflow: "hidden",
    transition: "max-height 0.5s ease, opacity 0.5s ease",
    opacity: showContact ? 1 : 0,
    display: "flex",
    gap: "15px",
    alignItems: "center",
    marginTop: "10px",
    fontWeight: "bold",
    fontSize: "0.95rem",
    flexWrap: "wrap",
  };

  const contactItemStyle = {
    color: "#fff",
    textDecoration: "underline",
    transition: "color 0.3s",
  };

  return (
    <nav style={navStyle}>
      <h1 style={{ letterSpacing: "2px" }}>Huss Cafe</h1>
      <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
        <div>
          <button style={navButtonStyle} onClick={() => navigate("/")}>
            Menu
          </button>
          <button style={navButtonStyle} onClick={() => navigate("/staff")}>
            Staff
          </button>
          <button style={navButtonStyle} onClick={() => navigate("/sales")}>
            📈 Sales
          </button>
          <button style={navButtonStyle} onClick={() => setShowContact(!showContact)}>
            📞 Contact
          </button>
        </div>
        <div style={contactStyle}>
          {/* Clickable mobile number */}
          <a
            href="tel:6280270772"
            style={contactItemStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f8b400")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
          >
            6280270772
          </a>
          {/* Instagram link */}
          <a
            href="https://www.instagram.com/yoraver__singh"
            target="_blank"
            rel="noopener noreferrer"
            style={contactItemStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f8b400")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
          >
            Instagram
          </a>
          {/* Google Maps / Location */}
          <a
            href="https://www.google.com/maps" // replace with your actual location link
            target="_blank"
            rel="noopener noreferrer"
            style={contactItemStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f8b400")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
          >
            Location
          </a>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
