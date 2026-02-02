// src/pages/AddConnectionPage.jsx
import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";

// Dummy user list (in real app, this will come from backend)
const allUsers = [
  { id: 1, name: "Suresh" },
  { id: 2, name: "Sivani" },
  { id: 3, name: "Ramesh" },
  { id: 4, name: "Sandra" },
  { id: 5, name: "Rahul" },
];

function AddConnectionPage() {
  const [search, setSearch] = useState("");

  // filter users by name starting with search
  const filteredUsers = allUsers.filter((user) =>
    user.name.toLowerCase().startsWith(search.toLowerCase())
  );

  // handle sending connection request
  const handleAddConnection = (user) => {
    const existing = JSON.parse(localStorage.getItem("pendingRequests")) || [];
    if (!existing.find((req) => req.id === user.id)) {
      const updated = [...existing, { ...user, status: "pending" }];
      localStorage.setItem("pendingRequests", JSON.stringify(updated));
      alert(`Connection request sent to ${user.name}`);
    } else {
      alert("Request already sent to this user!");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(135deg, #e0f7fa, #f1f5f9)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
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
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#1f2937",
        }}
      >
        🤝 Add New Connections
      </h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Search by user name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "14px 16px",
          borderRadius: "12px",
          border: "1px solid #d1d5db",
          marginBottom: "20px",
          outline: "none",
          fontSize: "15px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        }}
      />

      {/* Search Results */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 18px",
                background: "#ffffff",
                borderRadius: "12px",
                marginBottom: "12px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.08)",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 6px 10px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.08)";
              }}
            >
              <span style={{ fontSize: "16px", fontWeight: "500" }}>
                {user.name}
              </span>
              <FaPlus
                size={20}
                style={{
                  cursor: "pointer",
                  color: "#2563eb",
                  background: "#e0f2fe",
                  padding: "6px",
                  borderRadius: "50%",
                  transition: "background 0.2s",
                }}
                onClick={() => handleAddConnection(user)}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#bfdbfe")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#e0f2fe")}
              />
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#6b7280" }}>
            No users found matching your search.
          </p>
        )}
      </div>
    </div>
  );
}

export default AddConnectionPage;
