// src/pages/DashboardPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaPlus, FaBell } from "react-icons/fa"; // icons
import "../index.css";

function DashboardPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  // Dummy chat list
  const chats = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rahul" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#f9fafb",
      }}
    >
      {/* Top Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 15px",
          borderBottom: "1px solid #ddd",
        }}
      >
        {/* Motivational Text Center */}
        <div style={{ textAlign: "center", flexGrow: 1 }}>
          <h2 style={{ margin: "5px 0", fontWeight: "bold" }}>Breathe</h2>
          <p style={{ margin: "3px 0", fontStyle: "italic" }}>
            This moment will pass
          </p>
          <p style={{ margin: "3px 0", fontWeight: "500" }}>
            You are stronger than you feel
          </p>
        </div>

        {/* Icons Right */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <FaPlus
            size={22}
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/add_con_page")}
          />
          <FaBell
            size={22}
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/new_con_page")}
          />
          <FaUserCircle
            size={35}
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/profile")}
          />
        </div>
      </div>

      {/* Chat List in the middle */}
      <div style={{ flex: 1, overflowY: "auto", padding: "15px" }}>
        {chats.map((chat) => (
          <div
            key={chat.id}
            style={{
              padding: "15px",
              marginBottom: "10px",
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/chat/${chat.id}`)} // navigate to chat
          >
            <strong>{chat.name}</strong>
          </div>
        ))}
      </div>

      {/* Fixed Bottom Bar */}
      <div
        style={{
          padding: "10px",
          borderTop: "1px solid #ddd",
          background: "#fff",
          textAlign: "center",
        }}
      >
        <button
          className="auth-button"
          style={{ width: "200px", margin: "auto" }}
          onClick={() => navigate("/therapy")}
        >
          Therapy
        </button>
      </div>
    </div>
  );
}

export default DashboardPage;
