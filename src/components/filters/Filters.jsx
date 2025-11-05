import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../layout/Glasscard';
import { Filter } from 'lucide-react';

export const Filters = ({ statusFilter, priorityFilter, onStatusChange, onPriorityChange }) => (
  <GlassCard className="p-6 col-span-12 md:col-span-3 lg:col-span-2">
    <div className="space-y-6">
      <div>
        <h3 className="text-slate-300 text-sm font-semibold mb-3 flex items-center gap-2">
          <Filter className="w-4 h-4" />Status
        </h3>
        <div className="space-y-2">
          {['all', 'active', 'completed'].map((filter) => (
            <motion.button key={filter} whileHover={{ x: 4 }} onClick={() => onStatusChange(filter)} className={'w-full text-left px-3 py-2 rounded-lg transition-all ' + (statusFilter === filter ? 'bg-slate-200/20 text-slate-200 border border-slate-300/50' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5')}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-slate-300 text-sm font-semibold mb-3">Priority</h3>
        <div className="space-y-2">
          {['all', 'high', 'medium', 'low'].map((filter) => (
            <motion.button key={filter} whileHover={{ x: 4 }} onClick={() => onPriorityChange(filter)} className={'w-full text-left px-3 py-2 rounded-lg transition-all ' + (priorityFilter === filter ? 'bg-slate-200/20 text-slate-200 border border-slate-300/50' : 'text-slate-400 hover:text-slate-300 hover:bg-white/5')}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  </GlassCard>
);
