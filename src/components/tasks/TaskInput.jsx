import React, { useState } from 'react';
import { GlassCard } from '../layout/Glasscard';
import { TodoUtils } from '../../utils/TodoUtils';
import { Plus } from 'lucide-react';
import { DatePicker } from './DatePicker';
import { motion } from 'framer-motion';

export const TaskInput = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd({ text: text.trim(), priority, dueDate: dueDate || null });
      setText('');
      setDueDate('');
      setPriority('medium');
    }
  };
   return (
    <GlassCard className="p-6 col-span-12">
      <div className="flex flex-col md:flex-row gap-3">
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSubmit()} placeholder="Add a new task..." className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-300/50 focus:border-slate-300/50 transition-all" />
        <div className="flex gap-3">
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300/50 cursor-pointer">
            <option value="low" className="bg-slate-900">Low</option>
            <option value="medium" className="bg-slate-900">Medium</option>
            <option value="high" className="bg-slate-900">High</option>
          </select>
          <DatePicker dueDate={dueDate} onChange={setDueDate} />
          <motion.button type="button" onClick={handleSubmit} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-slate-200 hover:bg-slate-300 text-slate-900 px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="hidden md:inline">Add</span>
          </motion.button>
        </div>
      </div>
    </GlassCard>
  );
};
