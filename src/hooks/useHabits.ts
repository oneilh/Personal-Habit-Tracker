import { useState, useEffect, useCallback } from 'react';
import { Habit } from '../types';
import { startOfDay, format, isSameDay, parseISO, subDays } from 'date-fns';

const LOCAL_STORAGE_KEY = 'habitual_data';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setHabits(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse habits', e);
      }
    }
    setIsLoading(false);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(habits));
    }
  }, [habits, isLoading]);

  const addHabit = (name: string, description: string, color: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      description,
      color,
      createdAt: new Date().toISOString(),
      history: [],
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const toggleHabit = (id: string, date: Date = new Date()) => {
    const dateStr = format(startOfDay(date), 'yyyy-MM-dd');
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        
        const isCompleted = h.history.includes(dateStr);
        const newHistory = isCompleted
          ? h.history.filter((d) => d !== dateStr)
          : [...h.history, dateStr];
          
        return { ...h, history: newHistory };
      })
    );
    return !habits.find(h => h.id === id)?.history.includes(dateStr);
  };

  return { habits, addHabit, deleteHabit, toggleHabit, isLoading };
}

export function calculateStreak(history: string[]): number {
  if (history.length === 0) return 0;

  const sortedDates = [...history]
    .map((d) => parseISO(d))
    .sort((a, b) => b.getTime() - a.getTime());

  const today = startOfDay(new Date());
  const yesterday = subDays(today, 1);
  
  let currentStreak = 0;
  let checkDate = sortedDates[0];

  // If the last completion was today or yesterday
  if (isSameDay(checkDate, today) || isSameDay(checkDate, yesterday)) {
    let expectedDate = checkDate;
    
    for (const completedDate of sortedDates) {
      if (isSameDay(completedDate, expectedDate)) {
        currentStreak++;
        expectedDate = subDays(expectedDate, 1);
      } else {
        break;
      }
    }
  }

  return currentStreak;
}
