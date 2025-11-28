import { GoogleGenAI, Type } from "@google/genai";
import { Pet, MatchResponse } from '../types';

const apiKey = process.env.API_KEY || '';
// Initialize safe AI instance
const getAI = () => new GoogleGenAI({ apiKey });

export const findBestPetMatch = async (userDescription: string, availablePets: Pet[]): Promise<MatchResponse> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning empty matches.");
    return { matches: [] };
  }

  const ai = getAI();
  
  // Minimal payload to save tokens, sending only necessary fields
  const petsContext = availablePets.map(p => ({
    id: p.id,
    name: p.name,
    breed: p.breed,
    traits: p.traits,
    description: p.description,
    activityLevel: p.age // Inferring context
  }));

  const prompt = `
    Você é um especialista em adoção de animais (PetConnect).
    Descrição do Usuário: "${userDescription}"
    
    Aqui está a lista de pets disponíveis:
    ${JSON.stringify(petsContext)}

    Analise a descrição do usuário e os pets. 
    Selecione os top 3 pets que combinam com o estilo de vida, moradia e preferências do usuário.
    Forneça uma pontuação de compatibilidade (0-100) e uma razão curta e encorajadora (EM PORTUGUÊS) explicando por que este pet é um bom match.
    Se a entrada do usuário for sem sentido, retorne uma lista vazia.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  petId: { type: Type.INTEGER },
                  matchReason: { type: Type.STRING },
                  compatibilityScore: { type: Type.INTEGER }
                },
                required: ["petId", "matchReason", "compatibilityScore"]
              }
            }
          },
          required: ["matches"]
        }
      }
    });

    const text = response.text;
    if (!text) return { matches: [] };
    
    const result = JSON.parse(text) as MatchResponse;
    return result;

  } catch (error) {
    console.error("Gemini Matching Error:", error);
    return { matches: [] };
  }
};