
import React, { useState } from 'react';
import { Plus, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  const refineWithAI = async () => {
    if (!text.trim()) return;
    
    setIsAiLoading(true);
    try {
      // Initialize with process.env.API_KEY directly as per guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Refine this to-do task to be more actionable, concise, and clear. Original task: "${text}". Return only the refined text.`,
      });
      
      const refinedText = response.text?.trim();
      if (refinedText) {
        setText(refinedText);
      }
    } catch (error) {
      console.error('AI Refinement failed', error);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="relative flex items-center">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full pl-4 pr-24 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-400 text-slate-900 font-medium"
        />
        
        <div className="absolute right-2 flex items-center gap-1">
          <button
            type="button"
            onClick={refineWithAI}
            disabled={!text.trim() || isAiLoading}
            className={`p-2 rounded-xl transition-all ${
              text.trim() && !isAiLoading 
                ? 'text-indigo-500 hover:bg-indigo-50' 
                : 'text-slate-300 cursor-not-allowed'
            }`}
            title="Refine with AI"
          >
            {isAiLoading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
          </button>
          
          <button
            type="submit"
            disabled={!text.trim()}
            className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed shadow-sm transition-all"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </form>
  );
};

export default TodoInput;
