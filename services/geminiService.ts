import { GoogleGenAI } from "@google/genai";
import { Transaction } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (transactions: Transaction[], query: string): Promise<string> => {
  // Simplify data to save tokens and remove PII if this were real
  const simplifiedData = transactions.map(t => ({
    type: t.type,
    amount: t.amount,
    category: t.category,
    date: t.date.split('T')[0]
  }));

  const prompt = `
    You are a helpful, expert personal finance advisor.
    Here is the user's recent transaction history in JSON format (Currency: Indian Rupee ₹):
    ${JSON.stringify(simplifiedData)}

    User Question: "${query}"

    Please provide a helpful, encouraging, and specific answer based on their data. 
    If they ask for savings tips, look at their highest expense categories.
    Format your response in simple HTML (using <p>, <ul>, <li>, <strong>) but do NOT include markdown backticks or 'html' tags.
    Keep it under 200 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    let text = response.text || "I couldn't generate advice at this moment.";
    
    // Clean up potentially hallucinated markdown code blocks so it renders as pure HTML
    text = text.replace(/```html/g, '').replace(/```/g, '');
    
    return text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I'm having trouble connecting to the financial brain right now. Please try again later.";
  }
};

export interface PredictionResult {
  predictedAmount: number;
  analysis: string;
  savingsTip: string;
}

export const getExpenseForecast = async (transactions: Transaction[]): Promise<PredictionResult | null> => {
  const simplifiedData = transactions
    .filter(t => t.type === 'expense') // Only analyze expenses
    .map(t => ({
      amount: t.amount,
      category: t.category,
      date: t.date.split('T')[0]
  }));

  if (simplifiedData.length === 0) return null;

  const prompt = `
    You are a financial forecasting algorithm.
    Analyze these expense transactions (Indian Rupees ₹):
    ${JSON.stringify(simplifiedData)}

    Task: Predict the TOTAL expenses for the UPCOMING month.
    Logic: 
    1. Identify recurring fixed costs (like Rent, Internet).
    2. Estimate variable costs (Groceries, Transport) based on averages.
    3. Account for any obvious one-off large purchases (exclude them from prediction).

    Return ONLY a raw JSON object (no markdown, no backticks) with this exact structure:
    {
      "predictedAmount": number (The total predicted rupees for next month),
      "analysis": "string (A 2-sentence explanation of how you calculated this)",
      "savingsTip": "string (A specific tip to lower this prediction)"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    let text = response.text || "{}";
    
    // Clean up markdown code blocks if present (Gemini sometimes wraps JSON in ```json ... ```)
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(text) as PredictionResult;
  } catch (error) {
    console.error("Gemini Forecast Error:", error);
    return null;
  }
};