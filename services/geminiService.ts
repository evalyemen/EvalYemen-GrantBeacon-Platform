
import { GoogleGenAI } from "@google/genai";
import { SearchResult, Grant, Language } from "../types.ts";

export const searchGrants = async (
  query: string, 
  language: Language = 'en',
  location?: { lat: number; lng: number }
): Promise<SearchResult> => {
  // Create a new instance right before call to ensure latest API Key from selection dialog
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemPrompt = `You are a high-level strategic NGO consultant finding currently available funding.
  CRITICAL: Focus exclusively on CURRENTLY OPEN, NEW, RECENT, and UPCOMING grants/funds (2024-2025).
  Exclude closed opportunities.
  
  Format your response strictly using these markers for parsing:
  
  ---SUMMARY---
  [A 2-3 sentence strategic overview of the current landscape]
  
  ---GRANTS---
  GRANT: [Title]
  DONOR: [Donor Name]
  AMOUNT: [Estimated Amount]
  DEADLINE: [Date or "Rolling"]
  TYPE: [Financial/Technical/Assets/Training/Capacity Building/Development/Humanitarian/Peace/Youth Empowerment]
  DESCRIPTION: [Brief summary]
  URL: [Official website link]
  ---
  (Repeat for each identified grant)
  
  Language: Everything must be in ${language === 'ar' ? 'Arabic' : 'English'}.`;

  const userPrompt = `Strategic Scan: ${query}. Location Context: ${location ? `Lat ${location.lat}, Lng ${location.lng}` : 'Global'}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        tools: [{ googleSearch: {} }],
        // DO NOT use responseMimeType: "application/json" with googleSearch tool as it causes 401/auth conflicts
      },
    });

    const fullText = response.text || '';
    
    // Parse Summary
    const summaryMatch = fullText.match(/---SUMMARY---([\s\S]*?)(?=---GRANTS---|$)/);
    const aiSummary = summaryMatch ? summaryMatch[1].trim() : (language === 'ar' ? "اكتمل المسح الاستراتيجي." : "Strategic scanning complete.");

    // Parse Grants
    const grants: Grant[] = [];
    const grantBlocks = fullText.split('GRANT:').slice(1);

    grantBlocks.forEach((block, idx) => {
      const getField = (key: string) => {
        const regex = new RegExp(`${key}:\\s*(.*)`, 'i');
        const match = block.match(regex);
        return match ? match[1].trim() : '';
      };

      const title = getField('Title').split('\n')[0];
      const donor = getField('DONOR').split('\n')[0];
      const url = getField('URL').split('\n')[0] || '#';

      if (title && donor && url !== '#') {
        grants.push({
          id: `ai-grant-${idx}-${Date.now()}`,
          title,
          donor,
          amount: getField('AMOUNT').split('\n')[0] || (language === 'ar' ? "راجع الموقع" : "See portal"),
          deadline: getField('DEADLINE').split('\n')[0] || (language === 'ar' ? "غير محدد" : "Unknown"),
          type: (getField('TYPE').split('\n')[0] || 'Other') as any,
          description: getField('DESCRIPTION').split('\n')[0],
          url: url,
          eligibility: language === 'ar' ? "يرجى مراجعة وثائق المانح الرسمية." : "Consult official donor portal for eligibility details.",
          tags: [getField('TYPE').split('\n')[0], getField('DONOR').split('\n')[0]].filter(Boolean),
          status: 'Interested'
        });
      }
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => ({
        title: chunk.web?.title || 'Grounding Source',
        uri: chunk.web?.uri || '#'
      }))
      .filter((s: any) => s.uri !== '#') || [];

    return {
      grants,
      sources,
      aiSummary
    };
  } catch (error: any) {
    console.error("Discovery Engine Technical Error:", error);
    
    // Standardize error propagation for the UI to handle
    const msg = error?.message || "";
    if (msg.includes("401") || msg.includes("UNAUTHENTICATED") || msg.includes("API keys are not supported")) {
      throw new Error("AUTH_REQUIRED");
    }
    
    throw error;
  }
};
