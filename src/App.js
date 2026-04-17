import React, { useState } from "react";
import "./App.css";

function App() {

  const [idea, setIdea] = useState("");
  const [category, setCategory] = useState("coding");
  const [output, setOutput] = useState("");

  const generate = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ idea, category })
      });

      const data = await res.text();
      setOutput(data);

    } catch {
      setOutput("❌ Backend not running");
    }
  };

  return (
    <div className="main">

      {/* NAVBAR */}
      <div className="navbar">
        <h2 className="logo">EMERALD_ENGINE</h2>
        <div className="nav-links">
          <span>Builder</span>
          <span>Library</span>
          <span>Community</span>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">
        <h1>
          PROFESSIONAL <br />
          <span className="highlight">PROMPT ENGINEERING</span>
        </h1>
        <p>Build powerful AI prompts with precision and clarity</p>
      </div>

      {/* BUILDER */}
      <div className="builder">
        <div className="left-panel">
          <h3>INPUT CONTEXT</h3>

          <textarea
            placeholder="Enter your idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="coding">Coding</option>
            <option value="study">Study</option>
            <option value="business">Business</option>
          </select>

          <button onClick={generate}>Generate ⚡</button>
        </div>

        <div className="right-panel">
          <h3>GENERATION PREVIEW</h3>
          <div className="output-box">
            {output || "Your generated prompt will appear here..."}
          </div>
        </div>
      </div>

      {/* TOOLS */}
      <div className="tools">
        <h2 className="tools-title">TOOLS FOR THE NEW CREATIVE ERA</h2>

        <div className="card-grid">
          <div className="tool-card">
            <h3>⚡ Precision Builder</h3>
            <p>Create highly optimized prompts with structured formatting.</p>
          </div>

          <div className="tool-card">
            <h3>🌐 Community Library</h3>
            <p>Explore prompts shared by developers worldwide.</p>
          </div>

          <div className="tool-card">
            <h3>📁 History Vault</h3>
            <p>Save and revisit your prompts anytime.</p>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat-box">
          <h2>120ms</h2>
          <p>Fast Generation</p>
        </div>

        <div className="stat-box">
          <h2>99.9%</h2>
          <p>Accuracy</p>
        </div>

        <div className="stat-box">
          <h2>+42%</h2>
          <p>Efficiency Boost</p>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <p>© 2026 Emerald Engine • Built by You 🚀</p>
      </div>

    </div>
  );
}

export default App;