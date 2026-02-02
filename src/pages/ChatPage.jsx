// src/pages/ChatPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaPaperPlane } from "react-icons/fa";

function ChatPage() {
  const navigate = useNavigate();
  const { id } = useParams(); // get chat id from URL

  // Dummy user names (replace with backend later if needed)
  const users = {
    1: "Arun",
    2: "Priya",
    3: "Rahul",
  };

  const userName = users[id] || "Unknown";

  // Load messages from localStorage (if available)
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(`chat_${id}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");

  // Save messages to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem(`chat_${id}`, JSON.stringify(messages));
  }, [messages, id]);

  const handleSend = () => {
    if (input.trim() === "") return;

    const newMessage = { sender: "me", text: input, time: new Date().toISOString() };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#f5f5f5",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px",
          background: "#fff",
          borderBottom: "1px solid #ddd",
        }}
      >
        <FaArrowLeft
          size={20}
          style={{ cursor: "pointer", marginRight: "10px" }}
          onClick={() => navigate(-1)}
        />
        <h3 style={{ margin: 0 }}>{userName}</h3>
      </div>

      {/* Chat Messages */}
      <div
        style={{
          flex: 1,
          padding: "15px",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              alignSelf: msg.sender === "me" ? "flex-end" : "flex-start",
              background: msg.sender === "me" ? "#4f46e5" : "#e5e7eb",
              color: msg.sender === "me" ? "#fff" : "#000",
              padding: "10px 15px",
              borderRadius: "18px",
              maxWidth: "70%",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Bottom Input */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px",
          background: "#fff",
          borderTop: "1px solid #ddd",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <FaPaperPlane
          size={20}
          style={{ cursor: "pointer", color: "#4f46e5" }}
          onClick={handleSend}
        />
      </div>
    </div>
  );
}

export default ChatPage;
