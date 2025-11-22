import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { InfoPanel } from './components/InfoPanel';
import { EpitheliumModel } from './components/EpitheliumModel';
import { HISTOLOGY_STRUCTURES } from './constants';
import { getHistologyExplanation } from './services/geminiService';
import { Structure, AIExplanation, ViewMode } from './types';
import { Cuboid, Layers } from 'lucide-react';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [aiData, setAiData] = useState<AIExplanation | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.ASSEMBLED);

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!selectedId) {
        setAiData(null);
        return;
      }

      const structure = HISTOLOGY_STRUCTURES.find(s => s.id === selectedId);
      if (!structure) return;

      setLoading(true);
      // Clear previous data immediately to show loading state cleanly
      setAiData(null);
      
      try {
        const data = await getHistologyExplanation(structure.name);
        setAiData(data);
      } catch (e) {
        console.error("Failed to fetch AI data", e);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [selectedId]);

  const selectedStructure = selectedId 
    ? HISTOLOGY_STRUCTURES.find(s => s.id === selectedId) || null 
    : null;

  return (
    <div className="flex h-screen w-screen bg-slate-950 overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar 
        structures={HISTOLOGY_STRUCTURES} 
        selectedId={selectedId} 
        onSelect={handleSelect} 
      />

      {/* Main Content Area (3D View) */}
      <div className="flex-1 relative flex flex-col">
        
        {/* Toolbar */}
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <button 
            onClick={() => setViewMode(ViewMode.ASSEMBLED)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg backdrop-blur-md border transition-all ${
              viewMode === ViewMode.ASSEMBLED 
                ? 'bg-teal-500/80 border-teal-400 text-white' 
                : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-800/80'
            }`}
          >
            <Cuboid size={16} />
            <span className="text-sm font-medium">Assembled</span>
          </button>
          <button 
             onClick={() => setViewMode(ViewMode.EXPLODE)}
             className={`flex items-center gap-2 px-4 py-2 rounded-lg backdrop-blur-md border transition-all ${
              viewMode === ViewMode.EXPLODE 
                ? 'bg-teal-500/80 border-teal-400 text-white' 
                : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-800/80'
            }`}
          >
            <Layers size={16} />
            <span className="text-sm font-medium">Explode Layers</span>
          </button>
        </div>

        {/* 3D Canvas */}
        <div className="flex-1 cursor-move bg-gradient-to-b from-slate-950 to-slate-900">
          <EpitheliumModel 
            selectedId={selectedId} 
            onSelect={handleSelect} 
            viewMode={viewMode}
          />
        </div>
        
        {/* Instructions Overlay */}
        {!selectedId && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur text-slate-300 px-6 py-3 rounded-full border border-slate-700 text-sm pointer-events-none animate-bounce">
            Click on a cell or layer to learn more
          </div>
        )}
      </div>

      {/* Right Sidebar (Details) */}
      <InfoPanel 
        structure={selectedStructure} 
        explanation={aiData} 
        loading={loading} 
      />
    </div>
  );
};

export default App;