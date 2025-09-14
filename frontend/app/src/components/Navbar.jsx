import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  // ✅ Logout function
  const log = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/register");
  };

  // ✅ Listen for token changes in localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("token"));
    };

    // When token changes in the same or another tab
    window.addEventListener("storage", handleStorageChange);

    // Cleanup listener when component unmounts
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <nav
      style={{
        background: "linear-gradient(90deg, skyblue, #1e1e1e)",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        color: "white",
        fontSize: "18px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
      }}
    >
      {!token ? (
        <>
          <Link style={linkStyle} to="/register">Register</Link>
          <Link style={linkStyle} to="/login">Login</Link>
        </>
      ) : (
        <>
          <Link style={linkStyle} to="/">Home</Link>
          <Link style={linkStyle} to="/road">AI Roadmap</Link>
          <Link style={linkStyle} to="/all">Roadmaps</Link>
          <button
            onClick={log}
            style={{
              background: "transparent",
              border: "1px solid white",
              color: "white",
              padding: "5px 10px",
              cursor: "pointer",
              borderRadius: "5px",
              transition: "0.3s",
            }}
            onMouseOver={(e) => {
              e.target.style.background = "white";
              e.target.style.color = "black";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "white";
            }}
          >
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

// ✅ Common style for links
const linkStyle = {
  textDecoration: "none",
  color: "white",
  fontWeight: "bold",
  transition: "0.3s",
  padding: "5px 10px",
  borderRadius: "5px",
};

export default Navbar;
