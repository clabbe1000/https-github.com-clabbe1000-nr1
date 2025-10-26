
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const dataUrlToPart = (dataUrl: string) => {
    const [header, data] = dataUrl.split(',');
    const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
    return {
        inlineData: {
            data,
            mimeType,
        },
    };
};

export const editImage = async (prompt: string, images: string[]): Promise<string> => {
    try {
        const imageParts = images.map(dataUrlToPart);

        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [...imageParts, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const base64ImageBytes: string = part.inlineData.data;
              const mimeType = part.inlineData.mimeType;
              return `data:${mimeType};base64,${base64ImageBytes}`;
            }
        }
        throw new Error("Inget bildsvar mottogs från API:et.");

    } catch (error) {
        console.error("Fel vid bildgenerering:", error);
        throw new Error("Kunde inte generera bilden. Försök igen.");
    }
};
