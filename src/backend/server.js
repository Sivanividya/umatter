// backend/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Initialize OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// === HELPER FUNCTION: Detect distress ===
function detectDistress(text) {
  const distressKeywords = [
    "suicide",
    "kill myself",
    "end my life",
    "worthless",
    "i can’t do this",
    "no one cares",
    "depressed",
    "hopeless",
    "anxious",
    "i want to die",
  ];

  return distressKeywords.some((word) =>
    text.toLowerCase().includes(word)
  );
}

// === CBT AI Route ===
app.post("/api/ai", async (req, res) => {
  try {
    const { message, language } = req.body;

    // If no message provided
    if (!message) {
      return res.status(400).json({ error: "Message text is required." });
    }

    // Detect distress
    const isDistressed = detectDistress(message);

    // Build system prompt dynamically
    let systemPrompt =
      "You are a warm, compassionate Cognitive Behavioral Therapy (CBT) assistant. Your goal is to comfort, support, and gently guide users with positive psychology and behavioral insights. Respond kindly and thoughtfully.";
    if (isDistressed) {
      systemPrompt +=
        " The user might be experiencing emotional distress or suicidal thoughts. Respond with high empathy, ensure safety, and offer comforting suggestions. Encourage them to reach out to loved ones or mental health professionals.";
    }

    // Query OpenAI
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
    });

    const aiReply = completion.choices[0].message.content.trim();

    // Return AI reply and distress flag
    res.json({
      reply: aiReply,
      distressDetected: isDistressed,
    });
  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ error: "Failed to fetch AI reply" });
  }
});

// === Example test route ===
app.get("/", (req, res) => {
  res.send("✅ CBT AI Server is running successfully!");
});

// === Start Server ===
const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`🚀 Backend running at http://localhost:${PORT}`)
);
