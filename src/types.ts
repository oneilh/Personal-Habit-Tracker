import { format, isSameDay, parseISO, startOfDay, subDays } from 'date-fns';

export interface Habit {
  id: string;
  name: string;
  description?: string;
  color: string;
  createdAt: string;
  history: string[]; // List of ISO date strings (start of day) when the habit was completed
}

export type ThemeType = 'light' | 'dark' | 'system';

export interface HabitStats {
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
  totalCompletions: number;
}
