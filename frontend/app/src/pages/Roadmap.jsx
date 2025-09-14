import React, { useState } from "react";
import axios from "axios";

const Roadmap = () => {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [roadmapData, setRoadmapData] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/roadmap/ai",
        { name, duration, roadmapData },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(res.data.roadmap.roadmapData);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: loading ? "black" : "skyblue",
        minHeight: "100vh",
        padding: "20px",
        transition: "0.5s ease",
      }}
    >
      {loading ? (
        <h2
          style={{
            color: "white",
            textAlign: "center",
            marginTop: "40vh",
            fontSize: "24px",
          }}
        >
          Loading, please wait...
        </h2>
      ) : (
        <div style={{ maxWidth: "800px", margin: "auto", color: "black" }}>
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
            AI Roadmap Generator
          </h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Goal name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                display: "block",
                margin: "10px 0",
                width: "100%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid black",
              }}
            />
            <input
              type="text"
              placeholder="Duration (e.g. 6 months)"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
              style={{
                display: "block",
                margin: "10px 0",
                width: "100%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid black",
              }}
            />
            <textarea
              placeholder="Describe your goal details"
              value={roadmapData}
              onChange={(e) => setRoadmapData(e.target.value)}
              required
              style={{
                display: "block",
                margin: "10px 0",
                width: "100%",
                padding: "10px",
                borderRadius: "5px",
                border: "1px solid black",
                height: "100px",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                display: "block",
                margin: "10px 0",
                padding: "10px",
                width: "100%",
                backgroundColor: "black",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {loading ? "Generating..." : "Generate Roadmap"}
            </button>
          </form>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {result && (
            <div style={{ marginTop: "20px" }}>
              <h3>Generated Roadmap</h3>
              {result.steps.map((step, index) => (
                <div
                  key={index}
                  style={{
                    marginBottom: "20px",
                    border: "1px solid black",
                    padding: "10px",
                    borderRadius: "5px",
                    backgroundColor: "white",
                  }}
                >
                  <h4>
                    {step.month}: {step.goal}
                  </h4>
                  {step.skills && (
                    <div>
                      <strong>Skills:</strong>
                      <ul>
                        {step.skills.map((skill, i) => (
                          <li key={i}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {step.projects && (
                    <div>
                      <strong>Projects:</strong>
                      <ul>
                        {step.projects.map((proj, i) => (
                          <li key={i}>
                            <strong>{proj.title}</strong>: {proj.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {step.resources && (
                    <div>
                      <strong>Resources:</strong>
                      <ul>
                        {step.resources.map((resItem, i) => (
                          <li key={i}>
                            {resItem.type && <strong>{resItem.type}: </strong>}
                            {resItem.name}{" "}
                            {resItem.author && `(Author: ${resItem.author})`} -{" "}
                            <a
                              href={resItem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Link
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Roadmap;
