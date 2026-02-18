
import React, { useState, useEffect, useMemo } from 'react';
import { ListTodo, CheckCircle2, Circle, LayoutGrid, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import { Todo, FilterType } from './types';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('intellitask_todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem('intellitask_todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  }, [todos, filter]);

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
    percentage: todos.length === 0 ? 0 : Math.round((todos.filter(t => t.completed).length / todos.length) * 100),
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center py-8 px-4 sm:py-12">
      <div className="w-full max-w-2xl">
        {/* Header Section */}
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
              <span className="p-2 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200">
                <ListTodo size={28} />
              </span>
              IntelliTask
            </h1>
            <p className="mt-1 text-slate-500 font-medium">Capture ideas, manage tasks, focus on goals.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-white border border-slate-100 py-2 px-4 rounded-full shadow-sm">
            <Calendar size={14} />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
        </header>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total</p>
            <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">Active</p>
            <p className="text-2xl font-bold text-indigo-600">{stats.active}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm overflow-hidden relative">
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Done</p>
            <p className="text-2xl font-bold text-emerald-600">{stats.percentage}%</p>
            <div 
              className="absolute bottom-0 left-0 h-1 bg-emerald-500 transition-all duration-1000" 
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>

        {/* Main Interface */}
        <main className="space-y-6">
          <TodoInput onAdd={addTodo} />

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-2 px-1">
            <div className="flex bg-slate-200/50 p-1 rounded-xl">
              {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    filter === f 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            {stats.completed > 0 && (
              <button 
                onClick={clearCompleted}
                className="text-sm font-semibold text-slate-400 hover:text-red-500 transition-colors"
              >
                Clear Completed
              </button>
            )}
          </div>

          {/* List Section */}
          <div className="custom-scrollbar max-h-[60vh] overflow-y-auto pr-1">
            {filteredTodos.length > 0 ? (
              filteredTodos.map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  onToggle={toggleTodo} 
                  onDelete={deleteTodo} 
                />
              ))
            ) : (
              <div className="py-12 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-50 text-slate-300 rounded-full mb-4">
                  <LayoutGrid size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-700">No tasks found</h3>
                <p className="text-slate-400 text-sm max-w-[200px] mx-auto">
                  {filter === 'all' 
                    ? "Start your day by adding some tasks above!" 
                    : `You don't have any ${filter} tasks right now.`}
                </p>
              </div>
            )}
          </div>
        </main>

        {/* Footer info */}
        <footer className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-slate-400 text-xs gap-4">
          <p>© 2024 IntelliTask AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Sparkles size={12} className="text-indigo-400" />
              AI Powered Refinement
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={12} className="text-emerald-400" />
              Cloud Sync Ready
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
