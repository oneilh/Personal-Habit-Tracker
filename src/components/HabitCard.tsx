import React from 'react';
import { Habit } from '../types';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { Trash2 } from 'lucide-react';
import { format, startOfDay } from 'date-fns';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { cn } from '../lib/utils';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string, date?: Date) => boolean;
  onDelete: (id: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onDelete }) => {
  const today = format(startOfDay(new Date()), 'yyyy-MM-dd');
  const isCompletedToday = habit.history.includes(today);

  const handleToggle = () => {
    const turnedOn = onToggle(habit.id);
    if (turnedOn) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: [habit.color, '#ffffff']
      });
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group flex items-center justify-between py-4 border-b border-slate-50 dark:border-slate-800 last:border-0"
    >
      <div className="flex items-center gap-4">
        <Checkbox
          checked={isCompletedToday}
          onCheckedChange={handleToggle}
          className={cn(
            "h-6 w-6 rounded-md border-2 transition-all",
            isCompletedToday ? "bg-emerald-500 border-emerald-500" : "border-slate-200"
          )}
        />
        <div className="space-y-0.5">
          <p className={cn(
            "text-sm font-bold transition-all",
            isCompletedToday ? "text-slate-400 line-through" : "text-slate-700 dark:text-slate-200"
          )}>
            {habit.name}
          </p>
          {habit.description && (
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{habit.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div 
          className="w-2 h-2 rounded-full" 
          style={{ backgroundColor: habit.color }} 
        />
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-red-500"
          onClick={() => onDelete(habit.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
