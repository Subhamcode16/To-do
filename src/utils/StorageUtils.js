export const StorageUtils = {
  STORAGE_KEY: 'taskflow_todos_v1',
  loadTodos: () => {
    try {
      const stored = localStorage.getItem(StorageUtils.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },
  saveTodos: (todos) => {
    try {
      localStorage.setItem(StorageUtils.STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos:', e);
    }
  }
};