import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, width = 1024, height = 1024, seed = 0, steps = 4 } = req.body;

    if (!process.env.NVIDIA_API_KEY) {
      return res.status(500).json({ error: "NVIDIA_API_KEY is missing in environment variables." });
    }

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const invokeUrl = "https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux.2-klein-4b";

    const apiResponse = await fetch(invokeUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.NVIDIA_API_KEY}`,
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt, width, height, seed, steps })
    });

    const responseBody = await apiResponse.json();

    if (!apiResponse.ok) {
      return res.status(apiResponse.status).json({
        error: responseBody?.detail || responseBody?.error || "NVIDIA API error",
        details: responseBody
      });
    }

    const base64 = responseBody?.artifacts?.[0]?.base64;

    if (!base64) {
      return res.status(500).json({ error: "No image returned from NVIDIA API.", details: responseBody });
    }

    res.json({ base64 });
  } catch (error) {
    res.status(500).json({ error: error.message || "Server error." });
  }
});

app.listen(PORT, () => {
  console.log(`TKD Generator running on port ${PORT}`);
});
