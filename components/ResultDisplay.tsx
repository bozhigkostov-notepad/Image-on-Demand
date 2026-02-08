
import React, { useState } from 'react';
import { GeneratedImage } from '../types';

interface ResultDisplayProps {
  image: GeneratedImage;
  onEdit: (id: string, prompt: string) => void;
  isEditing: boolean;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, onEdit, isEditing }) => {
  const [editPrompt, setEditPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editPrompt.trim() && !isEditing) {
      onEdit(image.id, editPrompt);
      setEditPrompt('');
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 glass rounded-2xl shadow-2xl">
      <div className="relative group aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-700">
        <img src={image.url} alt="Marketing Visualization" className="w-full h-full object-cover" />
        
        {isEditing && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-indigo-300 font-medium">Reimagining your scene...</p>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            Refine with AI
            <span className="text-[10px] uppercase tracking-widest bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/30">Nano Banana Power</span>
          </h3>
          <p className="text-sm text-slate-400">Ask Gemini to change filters, lighting, or details.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={editPrompt}
            onChange={(e) => setEditPrompt(e.target.value)}
            disabled={isEditing}
            placeholder='e.g., "Make the lighting warmer", "Add a retro film grain"...'
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isEditing || !editPrompt.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            {isEditing ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            )}
            Apply
          </button>
        </form>

        <div className="flex flex-wrap gap-2 mt-4">
          {["Warm lighting", "Retro filter", "BW style", "Cyberpunk", "Minimalist"].map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => setEditPrompt(`Add a ${tag.toLowerCase()} effect`)}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded-full border border-slate-700 transition-colors"
            >
              + {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
