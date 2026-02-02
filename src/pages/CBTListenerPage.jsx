import React, { useEffect, useState, useRef } from "react";

function CBTPage() {
  const [transcript, setTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("Awaiting response...");
  const [warningCount, setWarningCount] = useState(0);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const distressWords = [
    "suicide", "kill", "die", "hopeless", "worthless", "alone",
    "tired", "depressed", "panic", "hurt", "anxious", "scared", "sad"
  ];

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setAiResponse("❌ Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      console.log("🎧 Listening started");
      setListening(true);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setAiResponse("⚠️ Speech recognition error. Restarting...");
      setListening(false);

      // Automatically restart after a small delay
      setTimeout(() => {
        try {
          recognition.start();
        } catch (err) {
          console.warn("Retry failed:", err);
        }
      }, 1500);
    };

    recognition.onresult = async (event) => {
      const lastResult = event.results[event.results.length - 1];
      const spokenText = lastResult[0].transcript.trim();
      setTranscript((prev) => prev + " " + spokenText);

      const distressDetected = distressWords.some((word) =>
        spokenText.toLowerCase().includes(word)
      );

      if (distressDetected) {
        const newCount = warningCount + 1;
        setWarningCount(newCount);

        try {
          const res = await fetch("http://localhost:3001/api/ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: spokenText }),
          });
          const data = await res.json();
          setAiResponse(data.reply || "Stay strong, you are not alone.");
        } catch (err) {
          setAiResponse("Error getting AI response.");
        }

        if (newCount >= 5) {
          alert(
            "⚠️ Critical distress detected. Notifying support connections..."
          );
        }
      }
    };

    recognitionRef.current = recognition;

    // Try starting automatically
    try {
      recognition.start();
    } catch (err) {
      console.error("Auto-start blocked:", err);
      setAiResponse("🔒 Please click anywhere or allow mic access manually.");
    }

    // Cleanup when leaving the page
    return () => {
      recognition.stop();
    };
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#eaf4f4",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, sans-serif",
        padding: "30px",
      }}
    >
      <h1 style={{ color: "#2b6777" }}>🧠 Cognitive Behavioral Therapy (CBT) Assistant</h1>
      <p style={{ fontSize: "18px", color: "#333", marginBottom: "20px" }}>
        This assistant continuously listens to detect distress and comforts you
        with empathetic advice.
      </p>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          width: "80%",
          maxWidth: "600px",
          textAlign: "center",
        }}
      >
        <p>
          <strong>🎙️ Status:</strong>{" "}
          {listening ? "Listening..." : "Restarting or waiting for permission..."}
        </p>
        <p><strong>Transcript:</strong> {transcript || "Say something..."}</p>
        <p><strong>AI Response:</strong> {aiResponse}</p>
        <p><strong>Warning Count:</strong> {warningCount}</p>
      </div>
    </div>
  );
}

export default CBTPage;
