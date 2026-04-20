import { Habit } from '../types';
import { useHabits, calculateStreak } from '../hooks/useHabits';
import { HabitCard } from './HabitCard';
import { AddHabitDialog } from './AddHabitDialog';
import { Progress } from './ui/progress';
import { format, startOfDay } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Calendar as CalendarIcon, CheckCircle2, Flame } from 'lucide-react';
import { Badge } from './ui/badge';
import { Heatmap } from './Heatmap';
import { Card, CardContent } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

export function Dashboard() {
  const { habits, addHabit, deleteHabit, toggleHabit, isLoading } = useHabits();
  const todayDate = format(new Date(), 'EEEE, MMMM do');
  const todayISO = format(startOfDay(new Date()), 'yyyy-MM-dd');

  const totalHabits = habits.length;
  const completedToday = habits.filter((h) => h.history.includes(todayISO)).length;
  const progress = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;
  
  const allHistory = habits.flatMap(h => h.history);
  const maxStreak = Math.max(...habits.map(h => calculateStreak(h.history)), 0);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-12 w-12 bg-slate-200 rounded-full"></div>
          <div className="h-4 w-32 bg-slate-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-zinc-950 text-[#1E293B] dark:text-slate-200 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Header Card */}
        <header className="col-span-1 md:col-span-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2">
          <div className="space-y-0.5">
            <h1 className="text-3xl font-extrabold tracking-tight">Habitual.</h1>
            <p className="text-sm text-slate-500 font-medium">
              {todayDate}
            </p>
          </div>
          <AddHabitDialog onAdd={addHabit} />
        </header>

        {/* Habits Bento Box */}
        <Card className="col-span-1 md:col-span-7 md:row-span-5 bg-white dark:bg-zinc-900 rounded-[24px] border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 pb-0 flex items-center justify-between">
            <h2 className="text-lg font-bold">Today's Habits</h2>
            <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold px-3 py-1 text-xs">
              {completedToday} of {totalHabits} Complete
            </Badge>
          </div>
          <ScrollArea className="flex-1 p-6">
            {habits.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-40">
                <CheckCircle2 className="w-10 h-10 mb-4" />
                <p className="text-sm font-medium">No habits tracked yet.</p>
              </div>
            ) : (
              <div className="space-y-1">
                <AnimatePresence mode="popLayout">
                  {habits.map((habit: Habit) => (
                    <HabitCard 
                      key={habit.id} 
                      habit={habit} 
                      onToggle={toggleHabit}
                      onDelete={deleteHabit}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </ScrollArea>
        </Card>

        {/* Streak Bento Box */}
        <Card className="col-span-1 md:col-span-5 md:row-span-3 bg-[#0F172A] text-[#F8FAFC] rounded-[24px] border-none shadow-xl flex flex-col items-center justify-center p-8 gap-1 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] opacity-5">
             <Flame className="w-64 h-64 fill-white" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">Current Streak</span>
          <span className="text-[100px] font-black leading-none">{maxStreak}</span>
          <span className="text-lg font-bold">Days in a row 🔥</span>
        </Card>

        {/* Progress Bento Box */}
        <Card className="col-span-1 md:col-span-5 md:row-span-2 bg-white dark:bg-zinc-900 rounded-[24px] border-slate-200/80 shadow-sm p-8 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Daily Progress</h3>
             <Badge variant="outline" className="text-emerald-500 border-none bg-emerald-50 dark:bg-emerald-950/30 text-[10px] font-bold">
               {progress === 100 ? '+100%' : 'Consistency Focus'}
             </Badge>
          </div>
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-4xl font-extrabold">{Math.round(progress)}%</span>
            <span className="text-xs text-slate-400 font-medium">Goal completions</span>
          </div>
          <Progress value={progress} className="h-2 bg-slate-100" />
        </Card>

        {/* Heatmap Bento Box */}
        <Card className="col-span-1 md:col-span-12 md:row-span-2 bg-white dark:bg-zinc-900 rounded-[24px] border-slate-200/80 shadow-sm p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <Heatmap history={allHistory} />
            <div className="grid grid-cols-3 gap-4 border-l border-slate-100 dark:border-slate-800 lg:pl-8">
               <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Total Checks</span>
                  <p className="text-xl font-bold">{allHistory.length}</p>
               </div>
               <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Habits</span>
                  <p className="text-xl font-bold">{habits.length}</p>
               </div>
               <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Best Streak</span>
                  <p className="text-xl font-bold">{maxStreak}</p>
               </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
