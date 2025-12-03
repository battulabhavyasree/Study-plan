import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Subject, UserPreferences, StudyPlanResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const scheduleSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    strategyOverview: {
      type: Type.STRING,
      description: "A brief motivational summary of the study strategy based on the student's weak areas and topics."
    },
    dailySchedules: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING, description: "The date or day name, e.g., 'Day 1 - Monday'" },
          slots: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                timeRange: { type: Type.STRING, description: "e.g., '09:00 - 10:30'" },
                subject: { type: Type.STRING, description: "Subject name or 'Break'" },
                activity: { type: Type.STRING, description: "Specific topic from the user's list or activity (e.g., 'Review Calculus Derivatives')" },
                focusReason: { type: Type.STRING, description: "Short reason like 'Gap: 20 marks' or 'High priority topic'" },
                isBreak: { type: Type.BOOLEAN, description: "True if this is a rest period" }
              },
              required: ["timeRange", "subject", "activity", "focusReason", "isBreak"]
            }
          }
        },
        required: ["day", "slots"]
      }
    }
  },
  required: ["strategyOverview", "dailySchedules"]
};

export const generateStudyPlan = async (
  subjects: Subject[],
  preferences: UserPreferences
): Promise<StudyPlanResponse> => {
  
  // Format the subjects and topics for the prompt
  const subjectsText = subjects.map(s => 
    `Subject: ${s.name}
     - Current Marks: ${s.currentMarks}/${s.totalMarks}
     - Target Marks: ${s.targetMarks}/${s.totalMarks}
     - Gap: ${s.targetMarks - s.currentMarks}
     - Topics to Cover: ${s.topics ? s.topics : "General Revision (No specific topics provided)"}`
  ).join('\n\n');

  const prompt = `
    Create a detailed, realistic study timetable for a student preparing for exams.
    
    Exam Date: ${preferences.examDate}
    Daily Study Window: ${preferences.startTime} to ${preferences.endTime}
    
    Subjects, Marks & Topics:
    ${subjectsText}
    
    Instructions:
    1. Prioritize subjects with the largest gap between Current and Target marks.
    2. YOU MUST schedule the specific 'Topics to Cover' provided for each subject. Distribute these specific topics across the study slots.
    3. If topics are provided, use them as the 'activity' in the schedule. Do not invent generic activities if topics are available.
    4. Break study sessions into manageable chunks (e.g., 1-2 hours) with short breaks in between.
    5. The 'focusReason' should explicitly mention the mark gap or importance of the topic.
    6. Provide a plan for the next 5-7 days (or until the exam if sooner).
    7. Ensure the output is strictly valid JSON matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: scheduleSchema,
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from AI.");
    }
    
    return JSON.parse(text) as StudyPlanResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};