import React from 'react';
import { GlassCard } from '../layout/Glasscard';
import { DateUtils } from '../../utils/DateUtils';
import { BarChart3 } from 'lucide-react';

export const StatsCard = ({ todos }) => {
  const completed = todos.filter(t => t.completed).length;
  const dueToday = todos.filter(t => !t.completed && t.dueDate && DateUtils.isToday(t.dueDate)).length;
  const overdue = todos.filter(t => !t.completed && DateUtils.isOverdue(t.dueDate)).length;

  return (
    <GlassCard className="p-6 md:p-7 lg:p-8 col-span-12 md:col-span-8 lg:col-span-9 xl:col-span-9">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-slate-300" />
        <h3 className="text-slate-200 font-semibold">Quick Stats</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <p className="text-slate-400 text-sm">Total Tasks</p>
          <p className="text-2xl font-bold text-slate-100 mt-1">{todos.length}</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-4">
          <p className="text-emerald-300 text-sm">Completed</p>
          <p className="text-2xl font-bold text-emerald-200 mt-1">{completed}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-4">
          <p className="text-amber-300 text-sm">Due Today</p>
          <p className="text-2xl font-bold text-amber-200 mt-1">{dueToday}</p>
        </div>
        <div className="bg-red-500/10 border border-red-400/30 rounded-xl p-4">
          <p className="text-red-300 text-sm">Overdue</p>
          <p className="text-2xl font-bold text-red-200 mt-1">{overdue}</p>
        </div>
      </div>
    </GlassCard>
  );
};