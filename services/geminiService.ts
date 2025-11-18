
import { GoogleGenAI, Type } from "@google/genai";
import { TaskSuggestion } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API will not be available.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        eisenhowerQuadrant: { 
            type: Type.STRING,
            enum: ['urgent-important', 'not-urgent-important', 'urgent-not-important', 'not-urgent-not-important'],
            description: 'Categorization based on the Eisenhower Matrix of urgency and importance.'
        },
        abcCategory: { 
            type: Type.STRING, 
            enum: ['A', 'B', 'C'],
            description: 'Prioritization based on ABC analysis (A=High, B=Medium, C=Low).'
        },
        estimatedPomodoros: { 
            type: Type.INTEGER,
            description: 'An estimation of how many 25-minute Pomodoro sessions the task will take.'
        },
        energy: { 
            type: Type.STRING, 
            enum: ['high', 'medium', 'low'],
            description: 'The mental energy level required to complete the task.'
        },
        smartGoalBreakdown: {
            type: Type.STRING,
            description: 'A brief suggestion on how to make the task a SMART (Specific, Measurable, Achievable, Relevant, Time-bound) goal.'
        },
        gtdCategory: {
            type: Type.STRING,
            description: 'A suggested category based on Getting Things Done (GTD) methodology.'
        },
        flowStateMatch: {
            type: Type.INTEGER,
            description: 'Rate from 1-10 based on Csikszentmihalyi Flow. 1=Boredom, 10=Anxiety, 6-7=Flow. Assess difficulty vs implied skill.'
        },
        workType: {
            type: Type.STRING,
            enum: ['deep', 'shallow'],
            description: 'Deep Work (Newport) requires focus. Shallow work is logistical/admin.'
        },
        parkinsonsDeadline: {
            type: Type.STRING,
            description: 'A suggested aggressively shorter deadline (approx 60-70% of time to user deadline) based on Parkinsons Law. Format: YYYY-MM-DD.'
        },
        isQuickWin: {
            type: Type.BOOLEAN,
            description: 'True if task takes < 5 minutes (GTD 2-minute rule approximation).'
        },
        controllables: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Stoicism: List specific aspects of this task within the users control.'
        },
        uncontrollables: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Stoicism: List specific aspects outside the users control.'
        },
        isHighImpact: {
            type: Type.BOOLEAN,
            description: 'Pareto Principle: Is this likely in the top 20% of tasks that yield 80% of results?'
        },
        bottleneckFor: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Theory of Constraints: List generic types of tasks that might be blocked by this (e.g., "Team review", "Deployment").'
        },
        optimalTime: {
            type: Type.STRING,
            enum: ['early-morning', 'morning', 'afternoon', 'evening', 'flexible'],
            description: 'Circadian Rhythm: Best time of day to perform this based on energy required.'
        },
        batchGroup: {
            type: Type.STRING,
            description: 'Tim Ferriss Batching: A category name to group this with (e.g., "Email", "Errands", "Coding").'
        },
        temptationBundle: {
            type: Type.STRING,
            description: 'Katherine Milkman: A suggestion of a reward to pair with this task if it seems tedious.'
        }
    },
    required: [
        'eisenhowerQuadrant', 'abcCategory', 'estimatedPomodoros', 'energy', 'smartGoalBreakdown', 
        'gtdCategory', 'flowStateMatch', 'workType', 'parkinsonsDeadline', 'isQuickWin', 
        'controllables', 'uncontrollables', 'isHighImpact', 'bottleneckFor', 'optimalTime', 
        'batchGroup', 'temptationBundle'
    ]
};

export const analyzeTaskWithGemini = async (
    title: string,
    description: string,
    deadline: string
): Promise<TaskSuggestion | null> => {
    if (!API_KEY) {
        console.error("Gemini API key is not configured.");
        return null;
    }
    
    const prompt = `
        Analyze the following task using advanced productivity frameworks.
        Task Title: "${title}"
        Task Description: "${description}"
        Task Deadline: ${deadline}
        Current Date: ${new Date().toISOString().split('T')[0]}

        Apply the following methodologies:
        1. **Eisenhower & ABC**: Standard matrix and prioritization.
        2. **Flow State (Csikszentmihalyi)**: Estimate difficulty/skill ratio (1-10).
        3. **Deep Work (Newport)**: Is this 'deep' (high focus) or 'shallow' (logistical)?
        4. **Parkinson's Law**: Suggest a tighter deadline (approx 30-40% sooner) to force efficiency.
        5. **Stoic Dichotomy**: What is strictly controllable vs uncontrollable?
        6. **Pareto (80/20)**: Is this a high-impact task?
        7. **GTD Quick Win**: Is this < 2-5 mins?
        8. **Circadian Rhythm**: When should this ideally be done?
        9. **Batching**: What group does this belong to?
        10. **Temptation Bundling**: Suggest a small reward/pairing.

        Return the response ONLY as a JSON object matching the provided schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        let jsonText = response.text.trim();
        // Remove trailing commas before parsing
        jsonText = jsonText.replace(/,(\s*[}\]])/g, '$1');
        const suggestions: TaskSuggestion = JSON.parse(jsonText);
        return suggestions;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return null;
    }
};
