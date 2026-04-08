import "dotenv/config";
import { GoogleGenAI, Type } from "@google/genai";

async function test() {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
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
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: { parts: [{ text: "Patient has a headache" }] },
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

    console.log("Success:", response.text);
  } catch (error) {
    console.error("Error:", error);
  }
}

test();
