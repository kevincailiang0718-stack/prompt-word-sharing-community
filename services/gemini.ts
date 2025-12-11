import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini
// We add a safety check for process.env to prevent "process is not defined" errors in browser runtimes.
const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateImageMetadata = async (base64Image: string) => {
  try {
    const modelId = "gemini-2.5-flash"; 
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG/PNG, 2.5 flash handles common types well
              data: base64Image
            }
          },
          {
            text: "Analyze this AI-generated artwork. Suggest a creative title (max 10 words), a list of 3-5 relevant tags, and a short description (max 30 words). Return JSON."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            description: { type: Type.STRING }
          },
          required: ["title", "tags", "description"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Image Analysis Error:", error);
    return null;
  }
};

export const refinePrompt = async (originalPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are an expert AI Art Prompt Engineer. Please optimize the following prompt to be more detailed, descriptive, and suitable for high-quality image generation (like Midjourney or Stable Diffusion). Keep it in English. 
      Original Prompt: "${originalPrompt}"
      
      Return JSON with a single field 'optimizedPrompt'.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                optimizedPrompt: { type: Type.STRING }
            }
        }
      }
    });
    
    const data = JSON.parse(response.text || "{}");
    return data.optimizedPrompt || originalPrompt;
  } catch (error) {
    console.error("Gemini Prompt Refine Error:", error);
    return originalPrompt;
  }
};