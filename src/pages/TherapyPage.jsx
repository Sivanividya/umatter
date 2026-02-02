// src/pages/TherapyPage.jsx
import React from "react";

function TherapyPage() {
  const quotes = [
    "Healing doesn’t mean the damage never existed. It means the damage no longer controls your life.",
    "You don’t have to control your thoughts. You just have to stop letting them control you.",
    "Self-care is how you take your power back.",
    "Peace begins with a deep breath.",
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div
      style={{
        padding: "20px",
        background: "linear-gradient(to right, #d7e9f7, #f6f9fc)",
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      {/* 🔙 Home Button */}
      <div style={{ position: "absolute", top: "20px", left: "20px" }}>
        <button
          onClick={() => (window.location.href = "/home")}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            background: "#111827",
            color: "white",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ⬅ Home
        </button>
      </div>

      {/* Header */}
      <header style={{ textAlign: "center" }}>
        <h1 style={{ color: "#1f2937", marginBottom: "10px" }}>🌿 Therapy Hub</h1>
        <p style={{ fontStyle: "italic", color: "#374151", maxWidth: "600px" }}>
          {randomQuote}
        </p>
      </header>

      {/* Buttons Layout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          width: "100%",
          maxWidth: "380px",
        }}
      >
        {/* Top Button */}
        <a href="tel:+911234567890" style={{ textDecoration: "none", width: "100%" }}>
          <button
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "12px",
              background: "#B29CA2",
              color: "white",
              fontWeight: "bold",
              fontSize: "16px",
              boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
            }}
          >
            📞 Talk to Someone
          </button>
        </a>

        {/* Middle Row → Circle Buttons with Labels */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            margin: "15px 0",
          }}
        >
          {/* Self-care */}
          <div style={{ textAlign: "center" }}>
            <button
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#a7f3d0",
                border: "none",
                boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                cursor: "pointer",
                fontSize: "28px",
              }}
              onClick={() => (window.location.href = "/selfcare")}
            >
              🌱
            </button>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#374151" }}>Self-care</p>
          </div>

          {/* Talk with AI */}
          <div style={{ textAlign: "center" }}>
            <button
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#c7d2fe",
                border: "none",
                boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                cursor: "pointer",
                fontSize: "28px",
              }}
              onClick={() => (window.location.href = "/talkwithai")}
            >
              🤖
            </button>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#374151" }}>Talk with AI</p>
          </div>

          {/* Mindfulness */}
          <div style={{ textAlign: "center" }}>
            <button
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#fde68a",
                border: "none",
                boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                cursor: "pointer",
                fontSize: "28px",
              }}
              onClick={() => (window.location.href = "/mindfulness")}
            >
              🧘
            </button>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#374151" }}>Relax</p>
          </div>
        </div>

        {/* Bottom Button */}
        <button
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "12px",
            background: "#9090C0",
            color: "white",
            fontWeight: "bold",
            fontSize: "16px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
          }}
          onClick={() => (window.location.href = "/cbt")}
        >
          🧠 Cognitive Behavioral Therapy 
        </button>
      </div>

      {/* Footer */}
      <footer style={{ color: "#6b7280", fontSize: "13px", marginBottom: "10px" }}>
        Remember: Every step you take is a step toward healing 💙
      </footer>
    </div>
  );
}

export default TherapyPage;
