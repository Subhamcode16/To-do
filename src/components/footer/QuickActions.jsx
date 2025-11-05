import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../layout/Glasscard';

export const QuickActions = ({ onClearCompleted, hasCompletedTasks }) => (
  <GlassCard className="p-6 col-span-12 md:col-span-6">
    <h3 className="text-slate-300 font-medium mb-3">Quick Actions</h3>
    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onClearCompleted} disabled={!hasCompletedTasks} className="w-full bg-red-400/10 hover:bg-red-400/20 border border-red-400/30 text-red-300 px-4 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
      Clear All Completed
    </motion.button>
  </GlassCard>
);
