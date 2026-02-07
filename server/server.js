import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai"; // The 2026 Unified SDK

dotenv.config();

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
// Increase limit to handle high-resolution canvas base64 data
app.use(express.json({ limit: '10mb' })); 
app.use(express.static(path.join(__dirname, "../client")));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/ask", async (req, res) => {
  try {
    const { question, image } = req.body; // 'image' should be base64 from your canvas

    const contents = [];

    // 1. Add drawing data if the user sent a canvas snapshot
    if (image) {
      contents.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: image.split(",")[1], // Strip the data:image/jpeg;base64 prefix
        },
      });
    }

    // 2. Add the text prompt with your custom personality
    const systemRules = `
      Rules:
      - Answer questions in paragraphs.
      -in mathematical equations just solve and give the answer.
      
      - Analyze the user's drawing and guess what it is.
    `;

    contents.push({ text: `${systemRules}\n\nUser Question: ${question || "What did I just draw?"}` });

    // 3. Call Gemini 3 Flash (Optimized for speed/vision)
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        thinkingConfig: { thinking_level: "minimal" } // Lowers latency for "real-time" drawing feel
      }
    });

    res.json({ answer: response.text });

  } catch (error) {
    console.error("Gemini Error:", error.message);
    res.status(500).json({ error: "Gemini request failed: " + error.message });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});