import { GoogleGenAI } from "@google/genai";
import { DailyLog, HealthMetrics } from "../types";
import { RECOMMENDATION_EXAMPLES } from './recommendation_examples';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

function createSummary(log: DailyLog, metrics: HealthMetrics): string {
    return `
    - Hair Texture: ${log.hairTexture}
    - Nail Condition: ${log.nailCondition}
    - Skin Health: ${log.skinHealth}
    - Stress Level: ${log.stressLevel}/10
    - Sleep Hours: ${log.sleepDuration}
    - Water Intake: ${log.waterIntake} Litres
    - Exercise: ${log.exerciseDuration} minutes
    - Menstrual Cycle Regularity: ${log.cycleRegularity}
    - Diet: ${log.dietType} with ${log.junkFoodFrequency} junk food consumption.
    - Calculated Health Score: ${metrics.healthScore}/100
    - Estimated PCOD Risk: ${metrics.pcodRisk}
    `;
}

export async function getDailyInsight(log: DailyLog, metrics: HealthMetrics): Promise<string> {
    const summary = `User's Daily Health Summary:\n${createSummary(log, metrics)}`;
    const prompt = `
    As an AI health assistant, analyze the user's daily summary and provide a concise, 2-3 sentence paragraph insight.
    The response MUST be plain text, not JSON or Markdown. Focus on connecting impactful data points, like how high stress might affect sleep and skin.
    The tone should be supportive and informative. Do not give medical advice.

    **Example Input:**
    - Stress Level: 8/10
    - Sleep Hours: 5
    - Skin Health: Acne-Prone

    **Example Output:**
    Your high stress levels and shorter sleep duration may be contributing to your skin's condition. Focusing on relaxation techniques before bed could help improve both your sleep and skin health over time.

    **User's Data:**
    ${summary}
    
    **Insight:**
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.5,
        maxOutputTokens: 150,
      }
    });

    return response.text?.trim() ?? '';
}

export async function getRecommendations(log: DailyLog, metrics: HealthMetrics): Promise<string> {
    const summary = createSummary(log, metrics);

    const exampleSection = RECOMMENDATION_EXAMPLES.map((ex, index) => `
---
**Example ${index + 1}:**
*User's Daily Health Summary:*
${ex.summary}
*Recommendation:*
${ex.recommendation}
---
    `).join('\n');

    const prompt = `
    You are an expert AI health assistant for women. Your task is to provide a personalized, actionable recommendation based on a user's daily health log.
    Use the provided examples to understand the pattern and generate a similar recommendation for the new user log.
    The recommendation should be a single, concise sentence or a short list of actionable tips. Keep it supportive and encouraging. Do not give medical advice. Do not add any extra text like "Recommendation:".

    Here are some examples:
    ${exampleSection}

    Now, based on the examples above, provide a recommendation for the following user summary.

    **New User's Daily Health Summary:**
    ${summary}
    
    **Recommendation:**
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.7,
            maxOutputTokens: 200,
        }
    });
    
    return response.text?.trim() ?? '';
}

export async function getMealRecommendations(log: DailyLog, metrics: HealthMetrics): Promise<string> {
    const summary = createSummary(log, metrics);

    const prompt = `
    You are an AI nutritionist specializing in women's health. Based on the user's daily health summary, generate a simple and healthy meal plan suggestion for one day (Breakfast, Lunch, Dinner).
    The meal plan should be tailored to their reported diet type (${log.dietType}) and health indicators (e.g., if skin is dry, suggest hydrating foods; if stress is high, suggest magnesium-rich foods).
    Keep it simple, practical, and easy to prepare. Avoid obscure ingredients. Do not give medical advice.
    Format the output as a simple list for Breakfast, Lunch, and Dinner, with a brief one-line reason for each suggestion.

    Example format:
    - **Breakfast:** Oatmeal with berries and nuts. (Reason: Provides sustained energy and antioxidants.)
    - **Lunch:** Quinoa salad with chickpeas and mixed vegetables. (Reason: High in protein and fiber.)
    - **Dinner:** Baked salmon with roasted sweet potatoes and broccoli. (Reason: Rich in Omega-3s and vitamins.)

    User's Daily Health Summary:
    ${summary}

    Meal Plan Suggestion:
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.8,
            maxOutputTokens: 300,
        }
    });

    return response.text?.trim() ?? '';
}