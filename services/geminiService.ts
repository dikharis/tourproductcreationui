import { GoogleGenAI, Type } from "@google/genai";
import { ProductCategory, CATEGORIES } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const suggestCategory = async (description: string): Promise<ProductCategory | null> => {
  if (!description.trim() || !apiKey) return null;

  try {
    const categoryNames = CATEGORIES.map(c => c.title).join(', ');
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `I have a tour activity described as: "${description}". 
      Based on this description, which of the following categories fits best? 
      Categories: ${categoryNames}.
      Return the exact category name.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedCategory: {
              type: Type.STRING,
              enum: Object.values(ProductCategory)
            },
            reasoning: {
              type: Type.STRING
            }
          },
          required: ["suggestedCategory"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;

    const data = JSON.parse(text);
    return data.suggestedCategory as ProductCategory;

  } catch (error) {
    console.error("Error suggesting category:", error);
    return null;
  }
};