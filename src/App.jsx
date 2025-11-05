import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import { DateUtils } from './utils/DateUtils';
import { StorageUtils } from './utils/StorageUtils';
import { TodoUtils } from './utils/TodoUtils';
import { AnimationVariants } from './utils/AnimationVariants';
import { motion } from 'framer-motion';
import { EtheralShadowBackground } from './components/background/EtheralShadowBackground';
import { Header } from './components/header/Header';
import { StatsCard } from './components/stats/StatsCard';
import { TaskInput } from './components/tasks/TaskInput';
import { TaskList } from './components/tasks/TaskList';
import { Filters } from './components/filters/Filters';
import { UpcomingTasks } from './components/footer/UpcomingTasks';
import { QuickActions } from './components/footer/QuickActions';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = StorageUtils.loadTodos();
    setTodos(loaded);
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  useEffect(() => {
    if (!isLoading) StorageUtils.saveTodos(todos);
  }, [todos, isLoading]);

  const addTodo = ({ text, priority, dueDate }) => {
    const newTodo = {
      id: TodoUtils.generateId(),
      text: text,
      completed: false,
      priority: priority,
      dueDate: dueDate,
      createdAt: Date.now(),
      order: todos.length
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (statusFilter === 'active' && todo.completed) return false;
    if (statusFilter === 'completed' && !todo.completed) return false;
    if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false;
    return true;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <EtheralShadowBackground />
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-slate-200 text-xl font-medium">
          Loading TaskFlow...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-100 relative overflow-hidden bg-transparent">
      <EtheralShadowBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:py-12">
        <motion.div variants={AnimationVariants.container} initial="hidden" animate="visible" className="grid grid-cols-12 gap-4 md:gap-6">
          <Header />
          <StatsCard todos={todos} />
          <TaskInput onAdd={addTodo} />
          <Filters statusFilter={statusFilter} priorityFilter={priorityFilter} onStatusChange={setStatusFilter} onPriorityChange={setPriorityFilter} />
          <TaskList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} onClearCompleted={clearCompleted} onReorder={setTodos} />
          <UpcomingTasks todos={todos} />
          <QuickActions onClearCompleted={clearCompleted} hasCompletedTasks={todos.some(t => t.completed)} />
        </motion.div>
      </div>
    </div>
  );
}


