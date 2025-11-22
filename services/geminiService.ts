import { GoogleGenAI, Type } from "@google/genai";
import { AIExplanation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHistologyExplanation = async (structureName: string): Promise<AIExplanation> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide a detailed histological explanation for the "${structureName}" in the context of Simple Squamous Epithelium. 
      Focus on its microscopic appearance, function, and relevance to tissues like endothelium or mesothelium.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING, description: "General definition and location." },
            function: { type: Type.STRING, description: "Physiological role (e.g., diffusion, filtration)." },
            clinicalSignificance: { type: Type.STRING, description: "Relevant diseases or conditions (e.g., mesothelioma, endothelial damage)." },
            microscopicFeatures: { type: Type.STRING, description: "Key features for identification under a microscope (H&E stain)." }
          },
          required: ["overview", "function", "clinicalSignificance", "microscopicFeatures"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIExplanation;
    }
    
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Error fetching histology data:", error);
    return {
      overview: "Unable to load AI content at this time.",
      function: "N/A",
      clinicalSignificance: "N/A",
      microscopicFeatures: "N/A"
    };
  }
};