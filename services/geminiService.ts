import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Language, SolutionData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const solutionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A concise summary of the solution (max 2-3 sentences).",
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          title: { type: Type.STRING, description: "Short title of the step" },
          description: { type: Type.STRING, description: "Detailed instruction for this step" }
        },
        required: ["id", "title", "description"]
      },
      description: "Step-by-step instructions to solve the problem."
    },
    tools: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of tools, websites, or resources needed."
    },
    template: {
      type: Type.STRING,
      description: "A full text template if the user asks for a document (letter, code, resume, plan). Null if not applicable.",
      nullable: true
    },
    templateType: {
      type: Type.STRING,
      description: "Type of template provided (e.g. 'Email', 'Resume'). Null if not applicable.",
      nullable: true
    }
  },
  required: ["summary", "steps", "tools"]
};

export const solveProblem = async (problem: string, language: Language, isSimpleMode: boolean = false): Promise<SolutionData> => {
  try {
    const model = "gemini-2.5-flash"; 
    
    let prompt = `Act as an expert problem solver. The user has the following problem: "${problem}". 
    Provide a solution in ${language}.
    
    Requirements:
    - Be practical, encouraging, and clear.
    - If the user asks for a document (like a letter, resume, agreement), provide the full text in the 'template' field.
    - If the user asks for code, provide it in the 'template' field.
    `;

    if (isSimpleMode) {
      prompt += " EXPLAIN LIKE I AM 5 YEARS OLD. Keep it extremely simple.";
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: solutionSchema,
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as SolutionData;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
