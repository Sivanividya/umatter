// src/pages/ProfilePage.jsx
import React from "react";

function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login"; // redirect to login page
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e0f2fe, #f1f5f9)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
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
      <div
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#1f2937" }}>
          👤 Profile
        </h2>

        {user ? (
          <div style={{ marginBottom: "20px" }}>
            <p>
              <strong style={{ color: "#374151" }}>Name:</strong> {user.name}
            </p>
            <p>
              <strong style={{ color: "#374151" }}>Username:</strong> {user.username}
            </p>
            <p>
              <strong style={{ color: "#374151" }}>Email:</strong> {user.email}
            </p>
            <p>
              <strong style={{ color: "#374151" }}>Age:</strong> {user.age}
            </p>
            <p>
              <strong style={{ color: "#374151" }}>Gender:</strong> {user.gender}
            </p>
            <p>
              <strong style={{ color: "#374151" }}>Contact:</strong> {user.contact_number}
            </p>
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#6b7280" }}>No user info found.</p>
        )}

        {/* Logout Button */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
          <button
            onClick={handleLogout}
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              width: "100%",
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
