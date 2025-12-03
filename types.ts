export interface Subject {
  id: string;
  name: string;
  currentMarks: number;
  targetMarks: number;
  totalMarks: number;
  topics: string; // Comma-separated list of topics
}

export interface UserPreferences {
  startTime: string; // "09:00"
  endTime: string;   // "22:00"
  examDate: string;  // "2023-12-01"
}

export interface ScheduleSlot {
  timeRange: string;
  subject: string;
  activity: string;
  focusReason: string; // e.g., "High gap of 20 marks"
  isBreak: boolean;
}

export interface DailySchedule {
  day: string; // "Monday, Oct 24"
  slots: ScheduleSlot[];
}

export interface StudyPlanResponse {
  strategyOverview: string;
  dailySchedules: DailySchedule[];
}

export enum AppState {
  LANDING,
  INPUT,
  LOADING,
  RESULT,
  ERROR
}