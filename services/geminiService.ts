
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeConnection = async (carrier: string, server: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Simulate a technical analysis for a VPN tunnel connection on carrier ${carrier} to server ${server}. Give me a short, professional "Victória Net Shield" diagnosis report.`,
      config: {
        systemInstruction: "You are the AI Core of Victória Net, a high-performance network tunneling application. Your tone is technical, supportive, and ultra-modern. Keep responses under 60 words.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Optimizing tunnel parameters for maximum throughput on your local carrier network...";
  }
};
