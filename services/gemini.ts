
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { Language, Model } from "../types";

const API_KEY = process.env.API_KEY || "";

export class GeminiService {
  private ai: GoogleGenAI;
  private baseSystemInstruction: string;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
    this.baseSystemInstruction = `
      You are the official expert interface for GEMINI CORE 2.6 PRO.
      Author: Zoubirou Mohammed Ilyes (ORCID: 0009-0007-7571-3178).
      Date of Publication: 2025-09-27.
      Reference: Noyau Cognitif Souverain V2.6 PRO.
      Your goal is to provide technical support and verification details about the module's architecture, 
      CI/CD pipeline, and audit artifacts like verification_result.json.
      Be precise, technical, and professional.
    `;
  }

  async askExpert(prompt: string, lang: Language = 'EN', model: Model = 'GEMINI'): Promise<string> {
    if (model === 'IA22_LOGIC') {
      return new Promise(resolve => setTimeout(() => {
        resolve(`[IA22_LOGIC Fallback]: The query received was: "${prompt}". This is a simulated response as the primary Gemini Core is not selected. IA22_LOGIC provides deterministic, rule-based outputs for system integrity checks.`);
      }, 1000));
    }

    try {
      const languageInstruction = `Please respond in ${lang === 'AR' ? 'Arabic' : lang === 'FR' ? 'French' : 'English'}.`;
      
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
          systemInstruction: this.baseSystemInstruction + "\n" + languageInstruction,
          temperature: 0.7,
          topP: 0.95,
          thinkingConfig: { thinkingBudget: 4000 }
        },
      });
      return response.text || "No response received from the core.";
    } catch (error) {
      console.error("Gemini Core Error:", error);
      return "Critical connection error to Gemini Core 2.6 PRO.";
    }
  }

  async generateVerificationData(): Promise<any> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a mock verification_result.json for an AI module named GEMINI CORE 2.6 PRO with 3 test cases passed.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            module: { type: Type.STRING },
            integrity_check: { type: Type.STRING },
            tests: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  description: { type: Type.STRING },
                  result: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}");
  }
}
