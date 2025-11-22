import React from 'react';
import { Structure } from '../types';
import { Microscope, Layers, Activity, Book } from 'lucide-react';

interface SidebarProps {
  structures: Structure[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ structures, selectedId, onSelect }) => {
  const layers = structures.filter(s => s.category === 'layer');
  const parts = structures.filter(s => s.category === 'structure');
  const concepts = structures.filter(s => s.category === 'concept');

  return (
    <div className="w-80 bg-slate-900 border-r border-slate-700 flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Microscope className="text-teal-400" />
          HistoLearn 3D
        </h1>
        <p className="text-slate-400 text-sm mt-1">Simple Squamous Epithelium</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
        
        {/* Layers Section */}
        <div>
          <h2 className="text-teal-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Layers size={14} /> Tissue Layers
          </h2>
          <div className="space-y-2">
            {layers.map((s) => (
              <button
                key={s.id}
                onClick={() => onSelect(s.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 border ${
                  selectedId === s.id
                    ? 'bg-teal-500/20 border-teal-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-slate-400 mt-1 truncate">{s.shortDescription}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Cell Parts */}
        <div>
          <h2 className="text-teal-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Activity size={14} /> Cell Structure
          </h2>
          <div className="space-y-2">
            {parts.map((s) => (
              <button
                key={s.id}
                onClick={() => onSelect(s.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 border ${
                  selectedId === s.id
                    ? 'bg-teal-500/20 border-teal-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-slate-400 mt-1 truncate">{s.shortDescription}</div>
              </button>
            ))}
          </div>
        </div>

         {/* Related Concepts */}
         <div>
          <h2 className="text-teal-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
            <Book size={14} /> Related Concepts
          </h2>
          <div className="space-y-2">
            {concepts.map((s) => (
              <button
                key={s.id}
                onClick={() => onSelect(s.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 border ${
                  selectedId === s.id
                    ? 'bg-teal-500/20 border-teal-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-slate-400 mt-1 truncate">{s.shortDescription}</div>
              </button>
            ))}
          </div>
        </div>

      </div>
      
      <div className="p-4 border-t border-slate-700 text-xs text-slate-500 text-center">
        Powered by Google Gemini 2.5
      </div>
    </div>
  );
};