import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit for base64 images
  app.use(express.json({ limit: '50mb' }));

  // API routes FIRST
  app.get("/api/debug-env", (req, res) => {
    res.json({
      envKeys: Object.keys(process.env).filter(k => k.includes('GEMINI') || k.includes('API') || k.includes('GOOGLE')),
      geminiKey: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.substring(0, 5) + '...' : 'undefined'
    });
  });

  app.post("/api/analyze", async (req, res) => {
    try {
      const { inputText, images } = req.body;
      
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const parts: any[] = [];
      if (inputText) {
        parts.push({ text: inputText });
      } else if (images && images.length > 0) {
        parts.push({ text: "Please analyze the case from these images." });
      }

      if (images && images.length > 0) {
        for (const img of images) {
          parts.push({
            inlineData: {
              mimeType: img.media_type,
              data: img.data
            }
          });
        }
      }

      const SYS = `You are an expert Homoeopathic physician. Analyze the case (from the provided text and/or images) based on the following pointers. 
If images are provided, extract all relevant symptom information from them. Pay special attention to nuanced symptoms like modalities, peculiar/rare symptoms, and concomitants.

Return ONLY a valid JSON object with the exact following structure:
{
  "general_symptoms": ["symptom 1", "symptom 2"],
  "modalities": {
    "aggravations": ["aggravation 1"],
    "ameliorations": ["amelioration 1"]
  },
  "peculiar_symptoms": ["peculiar symptom 1"],
  "concomitant_symptoms": ["concomitant symptom 1"],
  "predominant_miasm": "Psora | Sycosis | Syphilis | Tubercular",
  "pointers": [
    {
      "pointer": "Type of disease",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Pace of disease",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Depth of disease",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Background miasm",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Pathophysiology",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Sensitivity",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Reversibility/Irreversibility",
      "observation": "...",
      "miasmatic_affinity": "..."
    },
    {
      "pointer": "Current miasm",
      "observation": "...",
      "miasmatic_affinity": "..."
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: { parts },
        config: {
          systemInstruction: SYS,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              general_symptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              modalities: {
                type: Type.OBJECT,
                properties: {
                  aggravations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  ameliorations: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              },
              peculiar_symptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              concomitant_symptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              predominant_miasm: {
                type: Type.STRING
              },
              pointers: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    pointer: { type: Type.STRING },
                    observation: { type: Type.STRING },
                    miasmatic_affinity: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      const text = response.text || "{}";
      let result;
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          result = JSON.parse(jsonMatch[0]);
        } else {
          result = JSON.parse(text.replace(/```json|```/g, '').trim());
        }
      } catch (parseError) {
        console.error("JSON Parse error:", parseError, "Raw text:", text);
        throw new Error("Failed to parse AI response as JSON.");
      }
      res.json(result);

    } catch (error: any) {
      console.error("Analysis error:", error);
      res.status(500).json({ error: error.message || "Failed to analyze case" });
    }
  });

  // Vite middleware for development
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
