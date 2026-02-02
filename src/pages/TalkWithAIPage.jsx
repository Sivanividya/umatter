// src/pages/TalkWithAIPage.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TalkWithAIPage() {
  const [messages, setMessages] = useState([]);
  const [recording, setRecording] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");
  const [voices, setVoices] = useState([]);
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  // Load voices (for speech output)
  useEffect(() => {
    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      setVoices(allVoices);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Auto scroll to bottom when messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const quotes = [
    "🌸 You are stronger than you think.",
    "💡 Every day is a second chance.",
    "🌈 This too shall pass.",
    "🌟 Keep going, your story isn’t over.",
    "🕊️ Breathe, relax, and trust yourself."
  ];
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  // 🎙️ Start voice recognition
  const startRecording = () => {
    try {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Speech recognition not supported in this browser.");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang =
        selectedLang === "ta"
          ? "ta-IN"
          : selectedLang === "hi"
          ? "hi-IN"
          : "en-US";
      recognition.continuous = false;
      recognition.interimResults = false;
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setRecording(true);
        setMessages((prev) => [
          ...prev,
          { sender: "system", text: "🎙️ Listening..." }
        ]);
      };

      recognition.onresult = async (event) => {
        const userText = event.results[0][0].transcript.trim();
        setMessages((prev) => [...prev, { sender: "user", text: userText }]);

        try {
          const resp = await fetch("http://localhost:3001/api/ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userText, language: selectedLang }),
          });
          const data = await resp.json();
          const aiReply = data.reply || "I'm here for you.";

          setMessages((prev) => [...prev, { sender: "ai", text: aiReply }]);

          // Speak the AI reply aloud
          const utter = new SpeechSynthesisUtterance(aiReply);
          utter.lang =
            selectedLang === "ta"
              ? "ta-IN"
              : selectedLang === "hi"
              ? "hi-IN"
              : "en-US";

          const chosenVoice =
            voices.find((v) => v.lang.startsWith(utter.lang)) || voices[0];
          utter.voice = chosenVoice;
          window.speechSynthesis.speak(utter);
        } catch (err) {
          console.error("Error talking to AI:", err);
          setMessages((prev) => [
            ...prev,
            { sender: "ai", text: "⚠️ Error contacting AI." }
          ]);
        }
      };

      recognition.onerror = (err) => {
        console.error("Recognition error:", err);
        setRecording(false);
      };

      recognition.onend = () => {
        setRecording(false);
      };

      recognition.start();
    } catch (err) {
      console.error("Speech setup failed:", err);
      alert("Speech recognition setup failed.");
    }
  };

  // Stop listening
  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <div
      style={{
        padding: "0",
        height: "100vh",
        background: "linear-gradient(135deg, #e0f7fa, #f3e5f5)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#4f46e5",
          color: "white",
          padding: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottomLeftRadius: "15px",
          borderBottomRightRadius: "15px",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{ background: "transparent", border: "none", color: "white", fontSize: "18px" }}
        >
          ⬅ Back
        </button>
        <h2>🧘 Talk With AI</h2>
        <button
          onClick={() => navigate("/")}
          style={{ background: "transparent", border: "none", color: "white", fontSize: "18px" }}
        >
          🏠 Home
        </button>
      </div>

      {/* Quote */}
      <div style={{ textAlign: "center", margin: "10px", fontStyle: "italic", color: "#444" }}>
        {randomQuote}
      </div>

      {/* Language Selector */}
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <label style={{ fontWeight: "bold" }}>🌐 Choose Language: </label>
        <select
          value={selectedLang}
          onChange={(e) => setSelectedLang(e.target.value)}
          style={{ padding: "5px", borderRadius: "6px", marginLeft: "8px" }}
        >
          <option value="en">English</option>
          <option value="ta">Tamil</option>
          <option value="hi">Hindi</option>
        </select>
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: "1",
          overflowY: "auto",
          padding: "10px",
          background: "rgba(255,255,255,0.8)",
          margin: "0 10px",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign:
                msg.sender === "user"
                  ? "right"
                  : msg.sender === "ai"
                  ? "left"
                  : "center",
              margin: "10px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "10px 15px",
                borderRadius: "18px",
                background:
                  msg.sender === "user"
                    ? "#4f46e5"
                    : msg.sender === "ai"
                    ? "#e5e7eb"
                    : "transparent",
                color:
                  msg.sender === "user"
                    ? "white"
                    : msg.sender === "ai"
                    ? "black"
                    : "#555",
                maxWidth: "70%",
                wordWrap: "break-word",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Control Buttons */}
      <div style={{ textAlign: "center", padding: "15px" }}>
        <button
          onClick={startRecording}
          disabled={recording}
          style={{
            padding: "12px 25px",
            background: "#4f46e5",
            color: "white",
            borderRadius: "25px",
            marginRight: "10px",
            fontSize: "16px",
          }}
        >
          🎤 Start Talking
        </button>
        <button
          onClick={stopRecording}
          disabled={!recording}
          style={{
            padding: "12px 25px",
            background: "red",
            color: "white",
            borderRadius: "25px",
            fontSize: "16px",
          }}
        >
          ⏹ Stop
        </button>
      </div>
    </div>
  );
}

export default TalkWithAIPage;
