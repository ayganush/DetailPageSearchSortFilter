import React from "react";
import Products from "../components/products/Products";

const Home = () => {
  return (
    <div style={{ padding: "20px 0", backgroundColor: "#f8f9fa", minHeight: "80vh" }}>
      <h1 style={{ textAlign: "center", color: "#0d6efd", marginBottom: "30px" }}>
        Our Products
      </h1>
      <Products />
    </div>
  );
};

export default Home;
