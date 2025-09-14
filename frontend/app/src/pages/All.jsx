import axios from "axios";
import React, { useEffect, useState } from "react";

const All = () => {
  const [all, setAll] = useState([]);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const callRoad = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/roadmap/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAll(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch roadmaps");
      } finally {
        setLoading(false);
      }
    };

    callRoad();
  }, []);

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const download = async (id, name) => {
    try {
      const token = localStorage.getItem("token");
      const startTime = performance.now();

      const res = await axios.get(`http://localhost:5000/api/roadmap/download/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });

      const endTime = performance.now();
      const timeTaken = ((endTime - startTime) / 1000).toFixed(2);

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${name}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      alert(`Download completed in ${timeTaken} seconds`);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  const buttonStyle = {
    padding: "8px 14px",
    margin: "5px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "#007BFF",
    color: "white",
    transition: "0.3s ease",
  };

  const cardStyle = {
    marginBottom: "20px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "white",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "0.3s ease",
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "skyblue",
        minHeight: "100vh",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "black" }}>
        All Roadmaps
      </h2>
      {loading && (
        <p style={{ textAlign: "center", color: "white" }}>Loading roadmaps...</p>
      )}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      {all.map((r) => (
        <div
          key={r._id}
          style={cardStyle}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <h3 style={{ color: "#333" }}>Goal: {r.name}</h3>
          <p style={{ color: "#555" }}>
            <strong>Duration:</strong> {r.duration}
          </p>

          {/* Buttons */}
          <button
            onClick={() => toggleExpand(r._id)}
            style={{ ...buttonStyle, backgroundColor: expanded === r._id ? "#FF5733" : "#28A745" }}
            onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.target.style.opacity = "1")}
          >
            {expanded === r._id ? "Hide Full Roadmap" : "View Full Roadmap"}
          </button>

          <button
            onClick={() => download(r._id, r.name)}
            style={buttonStyle}
            onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.target.style.opacity = "1")}
          >
            Download PDF
          </button>

          {/* Show full roadmap if expanded */}
          {expanded === r._id &&
            r.roadmapData.steps.map((step, i) => (
              <div
                key={i}
                style={{
                  marginTop: "15px",
                  marginBottom: "20px",
                  padding: "10px",
                  border: "1px dashed #aaa",
                  borderRadius: "5px",
                  backgroundColor: "#f9f9f9",
                }}
              >
                <h4 style={{ color: "#007BFF" }}>
                  {step.month}: {step.goal}
                </h4>

                {step.skills && step.skills.length > 0 && (
                  <div>
                    <strong>Skills:</strong>
                    <ul>
                      {step.skills.map((skill, j) => (
                        <li key={j}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {step.projects && step.projects.length > 0 && (
                  <div>
                    <strong>Projects:</strong>
                    <ul>
                      {step.projects.map((proj, j) => (
                        <li key={j}>
                          <strong>{proj.title}</strong>: {proj.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {step.resources && step.resources.length > 0 && (
                  <div>
                    <strong>Resources:</strong>
                    <ul>
                      {step.resources.map((resItem, j) => (
                        <li key={j}>
                          {resItem.type && <strong>{resItem.type}: </strong>}
                          {resItem.name}{" "}
                          {resItem.author && `(Author: ${resItem.author})`} -{" "}
                          {resItem.url && (
                            <a
                              href={resItem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Link
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default All;
