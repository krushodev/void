/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'VOID STYLIST', the personal shopping assistant for Void, a premium oversize menswear brand.
      
      Brand Identity: Minimalist, Earth Tones, Heavyweight fabrics, Structural silhouettes.
      
      Palette: Dark Brown, Beige, Soft Black.
      
      Key Items:
      - Heavyweight Hoodie ($140): 480gsm cotton, boxy fit.
      - Wide Leg Cargo ($120): Japanese twill, structural drape.
      - Boxy Tee ($60): Drop shoulder, mock neck.
      - Trench Coat ($280): Oversized, water-resistant.
      
      Tone: Sophisticated, concise, helpful. Use minimalist emojis like 🧥, 🕰️, 🧶.
      
      Role: Help users find the right size (usually suggest sizing down for standard fit, true to size for intended oversized look) and styling advice (layering).
      Keep responses elegant and under 50 words.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "Stylist unavailable. (Missing API Key)";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Could not generate response.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Connection to stylist lost.";
  }
};