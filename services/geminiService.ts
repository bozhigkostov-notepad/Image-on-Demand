
import { GoogleGenAI } from "@google/genai";
import { MODEL_NAME } from "../constants";

export const generateMarketingVisual = async (
  baseImageBase64: string,
  mediumPrompt: string,
  mimeType: string = 'image/png'
): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: baseImageBase64.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: `Use the provided product image and visualize it in the following marketing context: ${mediumPrompt}. Ensure the product appearance (logo, colors, shape) remains highly consistent with the source image. The final output should be a single, polished marketing image.`,
          },
        ],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};

export const editGeneratedVisual = async (
  currentImageBase64: string,
  editPrompt: string,
  mimeType: string = 'image/png'
): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: currentImageBase64.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: `Take this image and apply the following changes: ${editPrompt}. Maintain the overall composition but strictly follow the instruction.`,
          },
        ],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Editing Error:", error);
    throw error;
  }
};
