
import React from 'react';
import { Check, Trash2, Square, CheckSquare } from 'lucide-react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div 
      className={`group flex items-center justify-between p-4 mb-3 bg-white border rounded-xl transition-all duration-200 hover:shadow-md ${
        todo.completed ? 'opacity-60 bg-slate-50 border-slate-200' : 'border-slate-100'
      }`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button 
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 transition-colors duration-200 ${
            todo.completed ? 'text-indigo-500' : 'text-slate-300 hover:text-indigo-400'
          }`}
        >
          {todo.completed ? <CheckSquare size={22} /> : <Square size={22} />}
        </button>
        <span 
          className={`truncate text-sm md:text-base font-medium transition-all duration-200 ${
            todo.completed ? 'line-through text-slate-400' : 'text-slate-700'
          }`}
        >
          {todo.text}
        </span>
      </div>
      
      <button 
        onClick={() => onDelete(todo.id)}
        className="ml-2 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TodoItem;
