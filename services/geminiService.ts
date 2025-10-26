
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

        if (!response.candidates || response.candidates.length === 0) {
            const blockReason = response.promptFeedback?.blockReason;
            if (blockReason) {
                throw new Error(`Bildgenereringen blockerades på grund av: ${blockReason}. Prova en annan bild eller prompt.`);
            }
            throw new Error("Inget bildsvar mottogs från API:et. Svaret kan ha blockerats.");
        }
        
        const candidate = response.candidates[0];

        if (!candidate.content || !candidate.content.parts) {
            throw new Error("Inget bildinnehåll hittades i API-svaret.");
        }

        for (const part of candidate.content.parts) {
            if (part.inlineData) {
              const base64ImageBytes: string = part.inlineData.data;
              const mimeType = part.inlineData.mimeType;
              return `data:${mimeType};base64,${base64ImageBytes}`;
            }
        }
        throw new Error("Inget bildsvar mottogs från API:et.");

    } catch (error) {
        console.error("Fel vid bildgenerering:", error);
        // Re-throw specific, user-friendly errors, otherwise a generic one.
        if (error instanceof Error && (error.message.includes("blockerades") || error.message.includes("mottogs från API:et") || error.message.includes("hittades i API-svaret"))) {
            throw error;
        }
        throw new Error("Kunde inte generera bilden. Ett oväntat fel inträffade.");
    }
};
