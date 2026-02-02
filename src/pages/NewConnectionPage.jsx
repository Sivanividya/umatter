// src/pages/NewConnectionPage.jsx
import React, { useEffect, useState } from "react";

function NewConnectionPage() {
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);

  useEffect(() => {
    const incoming = JSON.parse(localStorage.getItem("incomingRequests")) || [];
    const sent = JSON.parse(localStorage.getItem("pendingRequests")) || [];
    setIncomingRequests(incoming);
    setSentRequests(sent);
  }, []);

  const handleAccept = (user) => {
    const existingChats = JSON.parse(localStorage.getItem("chatUsers")) || [];
    if (!existingChats.find((u) => u.id === user.id)) {
      localStorage.setItem("chatUsers", JSON.stringify([...existingChats, user]));
    }

    const updatedIncoming = incomingRequests.filter((req) => req.id !== user.id);
    setIncomingRequests(updatedIncoming);
    localStorage.setItem("incomingRequests", JSON.stringify(updatedIncoming));

    const updatedSent = sentRequests.map((req) =>
      req.id === user.id ? { ...req, status: "accepted" } : req
    );
    setSentRequests(updatedSent);
    localStorage.setItem("pendingRequests", JSON.stringify(updatedSent));
  };

  const handleDecline = (user) => {
    const updatedIncoming = incomingRequests.filter((req) => req.id !== user.id);
    setIncomingRequests(updatedIncoming);
    localStorage.setItem("incomingRequests", JSON.stringify(updatedIncoming));

    const updatedSent = sentRequests.map((req) =>
      req.id === user.id ? { ...req, status: "declined" } : req
    );
    setSentRequests(updatedSent);
    localStorage.setItem("pendingRequests", JSON.stringify(updatedSent));

    alert(`Notification: ${user.name} declined your request.`);
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(135deg, #e0f2fe, #f1f5f9)",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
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
      <h1 style={{ textAlign: "center", marginBottom: "25px", color: "#1f2937" }}>
        🤝 Manage Connections
      </h1>

      {/* Incoming Requests Block */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
          padding: "20px",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ marginBottom: "15px", color: "#111827" }}>📥 New Requests</h2>
        {incomingRequests.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No new requests</p>
        ) : (
          incomingRequests.map((req) => (
            <div
              key={req.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                marginBottom: "12px",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                background: "#f9fafb",
              }}
            >
              <span style={{ fontWeight: "500" }}>{req.name}</span>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  style={{
                    background: "#10b981",
                    color: "white",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleAccept(req)}
                >
                  Accept
                </button>
                <button
                  style={{
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleDecline(req)}
                >
                  Decline
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sent Requests Block */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
          padding: "20px",
        }}
      >
        <h2 style={{ marginBottom: "15px", color: "#111827" }}>📤 Your Requests</h2>
        {sentRequests.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No requests sent</p>
        ) : (
          sentRequests.map((req) => (
            <div
              key={req.id}
              style={{
                padding: "12px",
                marginBottom: "12px",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                background: "#f9fafb",
              }}
            >
              <span>
                {req.name} —{" "}
                <strong
                  style={{
                    textTransform: "capitalize",
                    color:
                      req.status === "accepted"
                        ? "#10b981"
                        : req.status === "declined"
                        ? "#ef4444"
                        : "#2563eb",
                  }}
                >
                  {req.status}
                </strong>
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default NewConnectionPage;
