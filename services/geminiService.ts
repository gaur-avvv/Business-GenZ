
import { GoogleGenAI, Type, Modality, GenerateContentRequest } from "@google/genai";
import type { BusinessIdea } from '../types';
import type { Language } from "../utils/i18n";

const NARRATION_MODEL = 'gemini-2.5-flash-preview-tts';
const FLASH_MODEL = 'gemini-2.5-flash';
const PRO_MODEL = 'gemini-2.5-pro';

interface BaseParams {
    apiKey: string;
    language: Language;
}

interface GenerationParams extends BaseParams {
    userInput: string;
    enableThinking: boolean;
    location?: string;
    contentUrl?: string;
}

interface RegenerationParams extends GenerationParams {
    originalIdea: BusinessIdea;
    refinement: string;
}

interface NarrationParams extends BaseParams {
    text: string;
}

const getAIClient = (apiKey: string) => {
    if (!apiKey) {
        throw new Error("API Key is not configured.");
    }
    return new GoogleGenAI({ apiKey });
};


// Helper to find and parse JSON from a string
function extractJson(text: string): any | null {
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch && jsonMatch[1]) {
        try {
            return JSON.parse(jsonMatch[1]);
        } catch (e) {
            console.error("Failed to parse extracted JSON:", e);
        }
    }
    // Fallback for non-fenced code
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
        try {
            return JSON.parse(text.substring(firstBrace, lastBrace + 1));
        } catch(e) {
            console.error("Failed to parse fallback JSON:", e);
        }
    }
    console.warn("Could not find or parse JSON in the response. Returning null.");
    return null;
}

// Helper to parse coordinates from a location query string
function parseCoordinates(locationQuery: string): { latitude: number; longitude: number } | null {
    if (!locationQuery) return null;
    const match = locationQuery.match(/lat:\s*(-?\d+\.?\d*),\s*long:\s*(-?\d+\.?\d*)/i);
    if (match && match[1] && match[2]) {
        const latitude = parseFloat(match[1]);
        const longitude = parseFloat(match[2]);
        if (!isNaN(latitude) && !isNaN(longitude)) {
            return { latitude, longitude };
        }
    }
    return null;
}


async function generateStrategy(params: GenerationParams, promptFn: (userInput: string, language: Language, locationQuery?: string, contentUrl?: string) => string): Promise<BusinessIdea> {
    const { userInput, enableThinking, location: locationQuery, contentUrl, language, apiKey } = params;
    const ai = getAIClient(apiKey);

    const model = enableThinking ? PRO_MODEL : FLASH_MODEL;
    const tools: GenerateContentRequest['config']['tools'] = [];
    const coordinates = parseCoordinates(locationQuery || '');
    
    // Grounding setup
    tools.push({ googleSearch: {} });
    if (coordinates) {
        tools.push({ googleMaps: {} });
    }

    const requestConfig: GenerateContentRequest['config'] = {
        temperature: enableThinking ? 0.7 : 0.9,
    };

    if (tools.length > 0) {
        requestConfig.tools = tools;
    }

    if (coordinates) {
        requestConfig.toolConfig = {
            retrievalConfig: {
                latLng: coordinates,
            },
        };
    }
    
    if (enableThinking) {
        requestConfig.thinkingConfig = { thinkingBudget: 32768 };
    }

    const prompt = promptFn(userInput, language, locationQuery, contentUrl);
    
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: requestConfig,
        });
        
        const rawText = response.text;
        let parsedData = extractJson(rawText);

        if (!parsedData) {
            // Fallback if JSON parsing fails, which can happen with grounding.
            parsedData = {
                idea: "Grounded Analysis Result",
                marketInsight: "The model provided the following information based on a real-time search. The response was not in the expected structured format, so the raw output is shown below.",
                corePrinciple: "N/A",
                story: rawText,
            };
        }

        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(chunk => {
            if (chunk.web) return { title: chunk.web.title, uri: chunk.web.uri };
            if (chunk.maps) return { title: chunk.maps.title, uri: chunk.maps.uri };
            return null;
        }).filter(Boolean) as BusinessIdea['sources'];

        return { ...parsedData, sources };
    } catch (error) {
        console.error("Error generating strategy:", error);
        throw new Error("Failed to generate strategy. The model may have returned an invalid response. Check your API key and permissions.");
    }
}


export function generateBusinessIdea(params: GenerationParams): Promise<BusinessIdea> {
    const promptFn = (userInput: string, language: Language, locationQuery?: string, contentUrl?: string) => {
    const languageInstruction = language === 'hi' 
        ? "IMPORTANT: Your entire response, including all fields in the JSON output, MUST be in Hinglish (Hindi written in the Roman script)." 
        : "";
    
    return `
    As an expert business strategist and AI product architect, design a new business idea.
    ${languageInstruction}

    ${contentUrl ? `
    **Inspiration Context:**
    The user has provided this link for inspiration: ${contentUrl}.
    Your primary task is to derive the business idea from the core message, themes, problems, or opportunities presented in this content. Use Google Search to understand its context if necessary.
    ` : ''}

    Process:
    1.  Analyze Context: Analyze current market trends using Google Search. If an inspiration link is provided, its analysis takes precedence.
    2.  Select Core Principle: Choose a core principle from a well-known business book (e.g., '$100M Offers', 'The Lean Startup', 'Zero to One') that aligns with the context.
    3.  Synthesize Idea: Combine the context (trend/linked content) and the principle into a new business concept. User input should heavily influence the domain. User input: "${userInput || 'None provided, generate freely.'}"
    ${locationQuery ? `4.  **Localize the Idea**: Use Google Search and Google Maps data for the location "${locationQuery}" to tailor this business idea to the specific local market.` : ''}
    5.  Write the Story: Write a compelling, short yet comprehensive story ("business parable") showing how this idea is implemented and succeeds. To make it highly actionable, include names of real-world service companies where relevant (e.g., 'Shopify' for e-commerce, 'Packlane' for packaging, 'FedEx' for delivery).
    6.  Format Output: Your final output MUST be a single JSON object wrapped in \`\`\`json markdown, and nothing else.
    
    JSON Schema:
    {
      "idea": "A 1-2 sentence headline for the business idea.",
      "marketInsight": "The 'Why now?' - the market trend/insight driving the opportunity.",
      "corePrinciple": "The 'How?' - the foundational business principle and its source.",
      "story": "The full, generated business parable."
    }
    `;
    }
    return generateStrategy(params, promptFn);
}


export function generateImprovementStrategy(params: GenerationParams): Promise<BusinessIdea> {
     const promptFn = (userInput: string, language: Language, locationQuery?: string, contentUrl?: string) => {
     const languageInstruction = language === 'hi' 
        ? "IMPORTANT: Your entire response, including all fields in the JSON output, MUST be in Hinglish (Hindi written in the Roman script)." 
        : "";

     return `
     As an expert business consultant and growth strategist, analyze the following business problem and generate an actionable improvement strategy.
     ${languageInstruction}

    User's Business & Problem Description: "${userInput}"

    ${contentUrl ? `
    **Inspiration Context:**
    The user has provided this link for strategic inspiration: ${contentUrl}.
    Analyze the strategies, ideas, or principles from this content and apply them to the user's problem. Use Google Search to understand its context.
    ` : ''}

    Process:
    1.  **Analyze the Problem:** Deeply analyze the user's stated problem using Google Search for broader context. If an inspiration link is provided, prioritize applying its lessons.
    ${locationQuery ? `2.  **Local Market Analysis**: Use Google Search and Google Maps data for the location "${locationQuery}" to analyze the business's physical location. Consider nearby competitors, local customer behavior, and opportunities for location-based marketing or services.` : ''}
    3.  **Select Core Principle:** Choose a relevant principle from the inspirational content, a business book, a successful entrepreneur's playbook, or a modern startup growth strategy.
    4.  **Synthesize Strategy:** Combine your analysis with the principle to create a specific, actionable strategy headline.
    5.  **Write Implementation Story:** Write a brief yet comprehensive "business case study" story illustrating how a business like the user's implemented this strategy and achieved results. Include practical, actionable steps and mention real-world service companies where relevant (e.g., 'Klaviyo' for email marketing, 'Stripe' for payments) to make the plan tangible.
    6.  **Format Output:** Your final output MUST be a single JSON object wrapped in \`\`\`json markdown, and nothing else.
    
    JSON Schema:
    {
      "idea": "A 1-2 sentence headline for the improvement strategy.",
      "marketInsight": "An analysis of the user's core problem, incorporating web and local insights.",
      "corePrinciple": "The foundational business principle and its source.",
      "story": "The full, generated implementation story or case study."
    }
    `;
    }
    return generateStrategy(params, promptFn);
}

export function regenerateIdea(params: RegenerationParams): Promise<BusinessIdea> {
    const promptFn = () => {
        const languageInstruction = params.language === 'hi'
            ? "IMPORTANT: Your entire response, including all fields in the JSON output, MUST be in Hinglish (Hindi written in the Roman script)."
            : "";
        
        // We can omit the original user input here as the originalIdea object contains its distilled essence.
        const originalContext = JSON.stringify(params.originalIdea, (key, value) => key === 'sources' ? undefined : value, 2);

        return `
        You are a creative co-author and business strategist. The user has an existing business concept and wants to refine or continue it with a new idea.
        Your task is to seamlessly integrate the user's refinement into the original context to create a new, evolved version of the business idea and story. 
        Maintain the original's core principle unless the user suggests a change. The new story should feel like a natural continuation or an improved version of the original. Make it brief, comprehensive, and include names of real-world service companies where relevant to make the plan more actionable.
        ${languageInstruction}

        ${params.contentUrl ? `
        **Content Context:**
        The user has provided an inspirational link: "${params.contentUrl}".
        Your refined idea must incorporate insights from this content.
        ` : ''}

        ${params.location ? `
        **Location Context:**
        The user has specified a location: "${params.location}".
        Your refined idea and story must be tailored to this specific location.
        ` : ''}

        **Original Business Context:**
        \`\`\`json
        ${originalContext}
        \`\`\`

        **User's Refinement / Addition:**
        "${params.refinement}"

        **Process:**
        1.  **Analyze:** Understand the core of the original idea, the user's new input, and any new context (location or content link).
        2.  **Integrate:** Blend the refinement into the business concept. This might mean extending the story, pivoting the strategy, or adding a new feature.
        3.  **Regenerate:** Rewrite the entire business plan, including the headline, insight, and story, to reflect the integrated changes.
        4.  **Format Output:** Your final output MUST be a single JSON object wrapped in \`\`\`json markdown, following the original schema.

        JSON Schema:
        {
          "idea": "A new, refined 1-2 sentence headline for the business idea.",
          "marketInsight": "An updated 'Why now?' that incorporates the user's refinement.",
          "corePrinciple": "The original foundational business principle (unless changed by user).",
          "story": "The full, new, evolved business story."
        }
        `;
    };
    // Pass a dummy userInput to generateStrategy as the prompt function constructs the full prompt.
    return generateStrategy({ ...params, userInput: params.refinement }, promptFn);
}


export async function generateNarration(params: NarrationParams): Promise<string> {
    const { text, language, apiKey } = params;
    const ai = getAIClient(apiKey);
    const narrationInstruction = language === 'hi' 
        ? "Narrate this Hinglish story in a clear, engaging, and professional tone, suitable for a native speaker:"
        : "Narrate this story in a clear, engaging, and professional tone:";
    
    try {
        const response = await ai.models.generateContent({
            model: NARRATION_MODEL,
            contents: [{ parts: [{ text: `${narrationInstruction} ${text}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' },
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) {
            throw new Error("No audio data returned from API.");
        }
        return base64Audio;
    } catch (error) {
        console.error("Error generating narration:", error);
        throw new Error("Failed to generate audio narration. The TTS model might be unavailable or the request failed.");
    }
}
