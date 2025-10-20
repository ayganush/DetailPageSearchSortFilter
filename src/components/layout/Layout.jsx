import Header from "../header/Header";
import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";

const Layout = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh", 
        backgroundColor: "#f8f9fa", 
      }}
    >
      <Header />
      <main
        style={{
          flex: "1", 
          padding: "40px 20px",
          width: "90%",
          margin: "0 auto",
          backgroundColor: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          borderRadius: "12px",
        }}
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;

