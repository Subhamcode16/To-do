import React, { useRef, useEffect } from 'react';
import { useMotionValue, animate } from 'framer-motion';
import { GlassCard } from '../layout/Glasscard';
import { DateUtils } from '../../utils/DateUtils';

export const UpcomingTasks = ({ todos }) => {
  const dueTodayCount = todos.filter(t => !t.completed && t.dueDate && DateUtils.isToday(t.dueDate)).length;
  const thisWeekCount = todos.filter(t => !t.completed && t.dueDate && DateUtils.isThisWeek(t.dueDate)).length;

  return (
    <GlassCard className="p-6 col-span-12 md:col-span-6">
      <h3 className="text-slate-300 font-medium mb-3">Upcoming</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-slate-400">
          <span>Due Today</span>
          <span className="text-amber-300 font-semibold">{dueTodayCount}</span>
        </div>
        <div className="flex justify-between text-slate-400">
          <span>This Week</span>
          <span className="text-slate-300 font-semibold">{thisWeekCount}</span>
        </div>
      </div>
    </GlassCard>
  );
};
