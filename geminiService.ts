
import { GoogleGenAI, Type } from "@google/genai";

export const transcribeMedia = async (fileData: string, mimeType: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";
  const prompt = "Transcreva este conteúdo de mídia para texto detalhado. Identifique falantes se possível e forneça o conteúdo completo.";

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { data: fileData, mimeType } },
        { text: prompt }
      ]
    },
  });

  return response.text;
};

export const enhanceMedia = async (fileData: string, mimeType: string, resolution: string, isVideo: boolean) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = isVideo ? 'veo-3.1-fast-generate-preview' : 'gemini-3-pro-image-preview';
  
  if (isVideo) {
    try {
      let operation = await ai.models.generateVideos({
        model,
        prompt: `Enhance this video to ${resolution} resolution, preserving all original details and improving clarity.`,
        image: {
          imageBytes: fileData,
          mimeType: 'image/png' // Usando o frame inicial para contexto
        },
        config: {
          numberOfVideos: 1,
          resolution: resolution === '1080p' ? '1080p' : '720p',
          aspectRatio: '16:9'
        }
      });

      // Polling para operação do Veo
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        return `${downloadLink}&key=${process.env.API_KEY}`;
      }
      return null;
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
        throw new Error("KEY_RESET_REQUIRED");
      }
      throw error;
    }
  } else {
    // Image enhancement using high quality generation or editing
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { inlineData: { data: fileData, mimeType } },
          { text: `Reconstruct and enhance this image to ${resolution} quality with maximum detail and sharpness.` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: resolution === "4K" ? "4K" : (resolution === "2K" ? "2K" : "1K")
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  }
};
