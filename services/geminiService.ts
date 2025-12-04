
import { GoogleGenAI, Type } from "@google/genai";
import { Notification, ActionItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateInboxSummary = async (notifications: Notification[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "AI features are disabled (Missing API Key).";
  }

  try {
    const context = notifications
      .map(n => `[${n.app} - ${n.time}] ${n.title}: ${n.content}`)
      .join('\n');

    const prompt = `You are a helpful personal assistant. Summarize the following notifications into a single, concise, and friendly paragraph (max 2 sentences) that highlights the most critical items for the user.
    
    Notifications:
    ${context}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Gemini Summary Error:", error);
    return "Unable to generate summary at this time.";
  }
};

export const generateSmartReplies = async (notification: Notification): Promise<string[]> => {
  if (!process.env.API_KEY) return ["Ok", "Received", "Thanks"];

  try {
    const prompt = `Generate 3 short, contextually appropriate reply suggestions for this notification. 
    App: ${notification.app}
    Message: "${notification.content}"
    Context: The user is busy but polite.
    
    Return ONLY a JSON array of strings.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    const text = response.text;
    if (text) {
        return JSON.parse(text) as string[];
    }
    return ["Ok", "Check later", "Thanks"];
  } catch (error) {
    console.error("Gemini Reply Error:", error);
    return ["Ok", "Will do", "Thanks"];
  }
};

export const analyzePriority = async (title: string, content: string): Promise<'high' | 'medium' | 'low'> => {
  if (!process.env.API_KEY) return 'medium';

  try {
    const prompt = `Analyze the priority of this notification. Return ONLY one word: 'high', 'medium', or 'low'.
    Title: ${title}
    Content: ${content}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text?.trim().toLowerCase();
    if (text === 'high' || text === 'medium' || text === 'low') {
        return text;
    }
    return 'medium';
  } catch (error) {
    return 'medium';
  }
}

export const generateActionItems = async (notifications: Notification[]): Promise<ActionItem[]> => {
  if (!process.env.API_KEY || notifications.length === 0) return [];

  try {
    const context = notifications
      .filter(n => !n.read || n.priority === 'high') // Only look at relevant stuff
      .map(n => `ID: ${n.id} | App: ${n.app} | Content: ${n.title} - ${n.content}`)
      .join('\n');

    const prompt = `Analyze these notifications and extract concrete "Action Items" (To-Do tasks) for the user. 
    Ignore purely informational updates (like "User liked your photo"). 
    Focus on meetings, messages requiring replies, health alerts, or deadlines.
    
    Notifications:
    ${context}

    Return a JSON array of objects with fields: 'task' (string), 'sourceApp' (string), 'priority' ('high' or 'medium').`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              task: { type: Type.STRING },
              sourceApp: { type: Type.STRING },
              priority: { type: Type.STRING }
            }
          }
        }
      }
    });

    const text = response.text;
    if (text) {
      const parsed = JSON.parse(text);
      return parsed.map((item: any, index: number) => ({
        id: `action-${Date.now()}-${index}`,
        task: item.task,
        sourceApp: item.sourceApp,
        priority: item.priority === 'high' ? 'high' : 'medium',
        completed: false
      }));
    }
    return [];
  } catch (error) {
    console.error("Gemini Action Item Error:", error);
    return [];
  }
};
