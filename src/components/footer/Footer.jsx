import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        color: "white",
        padding: "30px 20px",
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h4 style={{ marginBottom: "10px", fontWeight: "600" }}>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit.
      </h4>
      <p style={{ marginBottom: "5px" }}> Contact: +000000000000</p>
      <p style={{ fontSize: "14px", opacity: "0.9" }}>
        © {currentYear} | Lorem, ipsum.
      </p>
    </footer>
  );
};

export default Footer;
