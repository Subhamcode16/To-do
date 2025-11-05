import React from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { GlassCard } from '../layout/Glasscard';
import { AnimationVariants } from '../../utils/AnimationVariants';
import { TaskItem } from './TaskItem';

export const TaskList = ({ todos, onToggle, onDelete, onEdit, onClearCompleted, onReorder }) => (
  <GlassCard className="p-6 col-span-12 md:col-span-9 lg:col-span-10 min-h-[400px]">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold text-slate-200">Tasks ({todos.length})</h2>
      {todos.some(t => t.completed) && (
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onClearCompleted} className="text-sm text-slate-400 hover:text-red-300 transition-colors">Clear Completed</motion.button>
      )}
    </div>
    {todos.length === 0 ? (
      <div className="text-center py-16">
        <p className="text-slate-500 text-lg">No tasks found</p>
        <p className="text-slate-600 text-sm mt-2">Add a new task to get started!</p>
      </div>
    ) : (
      <Reorder.Group axis="y" values={todos} onReorder={onReorder} className="space-y-3">
        <AnimatePresence mode="popLayout">
          {todos.map(todo => (
            <motion.div key={todo.id} variants={AnimationVariants.task} initial="hidden" animate="visible" exit="exit" layout>
              <TaskItem todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
            </motion.div>
          ))}
        </AnimatePresence>
      </Reorder.Group>
    )}
  </GlassCard>
);
