
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async generateDishDescription(dishName: string, category: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Write an appetizing, 2-sentence menu description for a ${category} dish named "${dishName}". Make it sound sophisticated and delicious.`,
      });
      return response.text || "Freshly prepared with the finest ingredients.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "An exquisite dish crafted by our master chefs.";
    }
  },

  async getBusinessInsights(data: any): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Based on the following restaurant data (Orders: ${JSON.stringify(data.orders)}, Menu: ${JSON.stringify(data.menu)}), provide 3 actionable business insights to increase revenue or efficiency. Keep it concise and professional. Use markdown formatting.`,
      });
      return response.text || "Increase marketing for high-margin items like desserts.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Focus on optimizing table turnover during peak hours.";
    }
  },

  async analyzeFeedback(feedback: string[]): Promise<{ sentiment: string; summary: string }> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze these customer reviews: ${feedback.join(' | ')}. Provide a summary and overall sentiment.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentiment: { type: Type.STRING },
              summary: { type: Type.STRING }
            },
            required: ["sentiment", "summary"]
          }
        }
      });
      return JSON.parse(response.text || '{"sentiment": "Neutral", "summary": "No feedback provided."}');
    } catch (error) {
      return { sentiment: "Unknown", summary: "Analysis unavailable." };
    }
  }
};
