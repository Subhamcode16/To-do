import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useState } from 'react';

export const DatePicker = ({ dueDate, onChange }) => {
  const [showPicker, setShowPicker] = useState(false);
  return (
    <div className="relative">
      <motion.button type="button" onClick={() => setShowPicker(!showPicker)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={dueDate ? 'px-4 py-3 rounded-xl border transition-all bg-slate-200/20 border-slate-300/50 text-slate-200' : 'px-4 py-3 rounded-xl border transition-all bg-white/5 border-white/10 text-slate-400 hover:border-slate-300/30'}>
        <Calendar className="w-5 h-5" />
      </motion.button>
      {showPicker && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-full mt-2 right-0 bg-slate-900 border border-white/10 rounded-xl p-3 shadow-2xl z-50">
          <input type="date" value={dueDate} onChange={(e) => { onChange(e.target.value); setShowPicker(false); }} className="bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400/50" />
        </motion.div>
      )}
    </div>
  );
};