// Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "20px",
        textAlign: "center",
        background: "linear-gradient(90deg, #1f4037, #99f2c8)",
        color: "#fff",
        marginTop: "30px",
        borderTop: "2px solid #fff",
      }}
    >
      Made by Yoraver Singh |{" "}
      <a href="tel:+916280270772" style={{ color: "#ffeb3b", textDecoration: "none" }}>
        6280270772
      </a>{" "}
      |{" "}
      <a href="mailto:yoraver123@gmail.com" style={{ color: "#ffeb3b", textDecoration: "none" }}>
        yoraver123@gmail.com
      </a>
    </footer>
  );
};

export default Footer;
