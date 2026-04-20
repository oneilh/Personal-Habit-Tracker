import React from 'react';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';
import { cn } from '../lib/utils';

interface HeatmapProps {
  history: string[]; // List of all completion dates across all habits
}

export function Heatmap({ history }: HeatmapProps) {
  // Last 35 days for the heatmap
  const days = Array.from({ length: 35 }).map((_, i) => {
    const date = subDays(startOfDay(new Date()), 34 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const count = history.filter(d => d === dateStr).length;
    return { dateStr, count };
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Consistency Heatmap</h3>
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-slate-200" />
            <div className="w-3 h-3 rounded-sm bg-emerald-100" />
            <div className="w-3 h-3 rounded-sm bg-emerald-300" />
            <div className="w-3 h-3 rounded-sm bg-emerald-500" />
          </div>
          <span>More</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {days.map((day, i) => (
          <div
            key={i}
            className={cn(
              "w-4 h-4 rounded-sm transition-colors duration-500",
              day.count === 0 && "bg-slate-100 dark:bg-slate-800",
              day.count === 1 && "bg-emerald-100",
              day.count === 2 && "bg-emerald-300",
              day.count >= 3 && "bg-emerald-500"
            )}
            title={`${day.dateStr}: ${day.count} completions`}
          />
        ))}
      </div>
    </div>
  );
}
