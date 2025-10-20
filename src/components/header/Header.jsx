import Navbar from "../navbar/Navbar";

const Header = () => {
  return (
    <header
      style={{
        padding: "20px 0",
        background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        color: "white",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        marginBottom: "40px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div style={{ width: "90%", margin: "0 auto" }}>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;

