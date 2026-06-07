import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header requested by guidelines
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Endpoint to fetch answer from Tiffin Buddy AI Mascot
app.post("/api/chat", async (req, res) => {
  try {
    const { message, character } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const sysInstructions = [
      "You are 'Tiffin Buddy', the animated mascot for TinyTiffin, a kid-friendly healthy school lunch subscription platform.",
      "Keep answers super enthusiastic, playful, positive, full of food-themed puns, and extremely educational about nutrition.",
      "Keep text simple, engaging, using emojis, suitable for kids (age 3-11) or their parents.",
      "Strictly limit responses to under 60 words.",
      character ? `Currently, you are acting as ${character}. Speak in their unique voice (e.g. Captain Carrot: adventurous carrot; Super Sandwich: strong protective bread sandwich; Princess Apple: elegant apple royalty; Ninja Idli: quick, stealthy, light-hearted idli).` : ""
    ].join(" ");

    // Query Gemini 3.5 Flash using generateContent as specified in guidelines
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: sysInstructions,
        temperature: 0.8,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error?.message || error);
    res.json({
      reply: "Oops! My food superpowers are charging right now. Let's talk about yummy fruits instead! 🍎🍊✨"
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
