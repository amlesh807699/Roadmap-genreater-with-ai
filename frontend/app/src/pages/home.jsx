import React, { useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';

const Home = () => {
  const token = localStorage.getItem("token");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768); // default mobile check

  // ✅ Listen for screen resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {!token ? (
        <h1 style={{ textAlign: "center", marginTop: "20px" }}>
          Please register to use this website
        </h1>
      ) : (
        <div
          style={{
            width: "100%",
            height: isMobile ? "70vh" : "100vh", // smaller height for mobile
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: isMobile ? "#e0f7fa" : "#e3f2fd" // different background if needed
          }}
        >
          <Spline
            scene="https://prod.spline.design/2eehIFf7fHvKNKLv/scene.splinecode"
            style={{
              width: isMobile ? "100%" : "80%", // full width on mobile, smaller on PC
              height: "100%"
            }}
          />
        </div>
      )}
    </>
  );
};

export default Home;
