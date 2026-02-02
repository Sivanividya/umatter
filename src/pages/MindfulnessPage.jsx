// src/pages/MindfulnessPage.jsx
import React, { useState, useEffect } from "react";

function MindfulnessPage() {
  const [phase, setPhase] = useState("Inhale");
  const [count, setCount] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => {
        if (c === 1) {
          if (phase === "Inhale") {
            setPhase("Hold");
            return 4;
          } else if (phase === "Hold") {
            setPhase("Exhale");
            return 4;
          } else {
            setPhase("Inhale");
            return 4;
          }
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <div
      style={{
        padding: "20px",
        background: "#e6fff7",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2>🧘 Mindfulness</h2>
      <p>Follow the guided breathing exercise below:</p>

      <div
        style={{
          marginTop: "40px",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "#66ccff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "20px",
          fontWeight: "bold",
          animation: "pulse 4s infinite",
        }}
      >
        {phase} {count}
      </div>
    </div>
  );
}

export default MindfulnessPage;
