import React from 'react';
import { Structure, AIExplanation } from '../types';
import { Loader2, BrainCircuit, BookOpen, Search } from 'lucide-react';

interface InfoPanelProps {
  structure: Structure | null;
  explanation: AIExplanation | null;
  loading: boolean;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ structure, explanation, loading }) => {
  if (!structure) {
    return (
      <div className="w-96 bg-slate-900 border-l border-slate-700 p-8 flex flex-col items-center justify-center text-center h-full">
        <div className="bg-slate-800 p-4 rounded-full mb-4">
          <Search className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Select a Structure</h3>
        <p className="text-slate-400">
          Click on a layer in the 3D model or select a structure from the sidebar to view detailed histological analysis.
        </p>
      </div>
    );
  }

  return (
    <div className="w-96 bg-slate-900 border-l border-slate-700 flex flex-col h-full overflow-hidden shadow-2xl z-10">
      {/* Header */}
      <div className="p-6 border-b border-slate-700 bg-slate-800/50">
        <h2 className="text-2xl font-bold text-white mb-1">{structure.name}</h2>
        <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-teal-500/20 text-teal-300 border border-teal-500/30 capitalize">
          {structure.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        
        {/* Static Short Description */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
          <p className="text-slate-200 leading-relaxed">{structure.shortDescription}</p>
        </div>

        {/* AI Content */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-teal-400 mb-2">
            <BrainCircuit className="w-5 h-5" />
            <h3 className="font-semibold">AI Analysis</h3>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-3">
              <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
              <p className="text-slate-500 text-sm animate-pulse">Consulting histological database...</p>
            </div>
          ) : explanation ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <section>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <BookOpen size={14}/> Overview
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">{explanation.overview}</p>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Microscopic Features</h4>
                <div className="bg-slate-800/50 p-3 rounded border-l-2 border-purple-500">
                  <p className="text-slate-300 text-sm">{explanation.microscopicFeatures}</p>
                </div>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Function</h4>
                <p className="text-slate-300 text-sm">{explanation.function}</p>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Clinical Significance</h4>
                <p className="text-slate-300 text-sm text-red-200/80 bg-red-900/20 p-3 rounded border border-red-900/50">
                  {explanation.clinicalSignificance}
                </p>
              </section>
            </div>
          ) : (
            <div className="text-slate-500 text-center py-8">Failed to load detailed data.</div>
          )}
        </div>
      </div>
    </div>
  );
};
