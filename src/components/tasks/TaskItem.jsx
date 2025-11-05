import React, { useState } from 'react';
import { Reorder, motion } from 'framer-motion';
import { TodoUtils } from '../../utils/TodoUtils';
import { DateUtils } from '../../utils/DateUtils';
import { Check } from 'lucide-react';
import { AlertCircle } from 'lucide-react';
import { Clock } from 'lucide-react';
import { Edit2 } from 'lucide-react';
import { Trash2 } from 'lucide-react';

export const TaskItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const priorityColor = TodoUtils.getPriorityColor(todo.priority);
  const overdue = DateUtils.isOverdue(todo.dueDate);

  const handleSave = () => {
    if (editText.trim()) onEdit(todo.id, editText.trim());
    setIsEditing(false);
  };

  const cardClass = 'group bg-white/5 hover:bg-white/8 backdrop-blur-sm border ' + priorityColor.border + ' border-l-4 rounded-xl p-4 transition-all cursor-move ' + (todo.completed ? 'opacity-60' : '') + ' ' + (overdue && !todo.completed ? 'bg-red-500/5' : '');
  const checkboxClass = 'mt-1 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ' + (todo.completed ? priorityColor.border + ' bg-slate-300' : 'border-slate-600 hover:border-slate-400');

  return (
    <Reorder.Item value={todo} id={todo.id} className={cardClass}>
      <div className="flex items-start gap-3">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onToggle(todo.id)} className={checkboxClass}>
          {todo.completed && <Check className="w-3 h-3 text-slate-900" />}
        </motion.button>
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setIsEditing(false); }} onBlur={handleSave} autoFocus className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300/50 w-full" />
          ) : (
            <div onDoubleClick={() => setIsEditing(true)}>
              <p className={'text-slate-100 ' + (todo.completed ? 'line-through text-slate-500' : '')}>{todo.text}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className={'text-xs px-2 py-1 rounded-md ' + priorityColor.bg + ' ' + priorityColor.text + ' font-medium border border-white/10'}>{todo.priority}</span>
                {todo.dueDate && (
                  <div className={'flex items-center gap-1 text-xs ' + (overdue ? 'text-red-300' : DateUtils.isToday(todo.dueDate) ? 'text-amber-300' : 'text-slate-400')}>
                    {overdue && <AlertCircle className="w-3 h-3" />}
                    <Clock className="w-3 h-3" />
                    <span>{DateUtils.formatDate(todo.dueDate)}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsEditing(true)} className="text-slate-400 hover:text-slate-200 transition-colors">
            <Edit2 className="w-4 h-4" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onDelete(todo.id)} className="text-slate-400 hover:text-red-300 transition-colors">
            <Trash2 className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </Reorder.Item>
  );
};
