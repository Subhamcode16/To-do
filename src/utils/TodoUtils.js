export const TodoUtils = {
  generateId: () => 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
  getPriorityColor: (priority) => {
    const colors = {
      high: { border: 'border-l-red-400', text: 'text-red-300', bg: 'bg-red-400/10' },
      medium: { border: 'border-l-amber-400', text: 'text-amber-300', bg: 'bg-amber-400/10' },
      low: { border: 'border-l-blue-400', text: 'text-blue-300', bg: 'bg-blue-400/10' }
    };
    return colors[priority] || colors.low;
  }
};