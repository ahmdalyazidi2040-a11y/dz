import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
    console.error("Gemini API Key is missing!");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function chatWithGemini(message: string, context?: string) {
    try {
        const chat = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: "You are a professional fashion designer assistant. Your goal is to help merchants design clothes. Be concise, helpful, and use emojis. Context: " + (context || "No context provided.") }],
                },
                {
                    role: "model",
                    parts: [{ text: "Understood! I am ready to help you design amazing fashion pieces. 👗✨" }]
                }
            ],
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error chatting with Gemini:", error);
        return "Sorry, I encountered an error. Please try again.";
    }
}
