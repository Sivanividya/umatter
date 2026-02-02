// src/pages/SelfCarePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SelfCarePage() {
  const [reminders, setReminders] = useState([]);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const addReminder = () => {
    if (input.trim()) {
      setReminders([...reminders, input]);
      setInput("");
      alert("✅ Reminder added! (You can connect notifications later)");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          ⬅ Back
        </button>
        <button
          onClick={() => navigate("/home")}
          style={{
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          🏠 Home
        </button>
      </div>

      {/* Title */}
      <h2
        style={{
          textAlign: "center",
          marginTop: "10px",
          fontSize: "28px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        🌱 Self-Care Hub
      </h2>
      <p style={{ textAlign: "center", fontStyle: "italic", marginBottom: "20px" }}>
        Small steps every day lead to big changes
      </p>

      {/* Tips Section */}
      <div
        style={{
          background: "#ffffffdd",
          borderRadius: "12px",
          padding: "15px",
          marginBottom: "20px",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h3>✨ Daily Tips</h3>
        <ul style={{ paddingLeft: "20px" }}>
          <li>💧 Drink a glass of water every 2 hours</li>
          <li>🚶 Take a short walk to refresh your mind</li>
          <li>📓 Write 3 positive things about today</li>
          <li>😴 Sleep at least 7–8 hours</li>
        </ul>
      </div>

      {/* Reminder Section */}
      <div
        style={{
          background: "#ffffffdd",
          borderRadius: "12px",
          padding: "15px",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3>⏰ Your Reminders</h3>
        <div style={{ display: "flex", marginBottom: "10px" }}>
          <input
            type="text"
            value={input}
            placeholder="Ex: Meditate at 7 AM"
            onChange={(e) => setInput(e.target.value)}
            style={{
              flexGrow: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={addReminder}
            style={{
              marginLeft: "10px",
              padding: "10px 15px",
              background: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ➕ Add
          </button>
        </div>

        <ul style={{ paddingLeft: "20px", flexGrow: 1, overflowY: "auto" }}>
          {reminders.length === 0 && (
            <p style={{ color: "#666", fontStyle: "italic" }}>
              No reminders yet. Add one above!
            </p>
          )}
          {reminders.map((rem, i) => (
            <li key={i} style={{ marginBottom: "5px" }}>
              ✅ {rem}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SelfCarePage;
