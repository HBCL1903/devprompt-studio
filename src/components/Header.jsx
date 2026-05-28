import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, History, Terminal } from 'lucide-react';

export default function Header() {
  const { history } = useApp();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 py-4 px-6 md:px-8 flex items-center justify-between">
      {/* Branding */}
      <div className="flex items-center space-x-3">
        <div className="bg-primary/20 border border-primary/40 p-2 rounded-xl flex items-center justify-center text-primary shadow-neonViolet">
          <Terminal size={22} className="animate-pulse" />
        </div>
        <div>
          <h1 className="font-outfit text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent select-none tracking-tight flex items-center gap-2">
            DevPrompt Studio
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border border-secondary/30 bg-secondary/10 text-secondary tracking-widest font-normal">
              MVP
            </span>
          </h1>
          <p className="text-[11px] text-gray-400 font-sans hidden sm:block">
            Estúdio local de engenharia de prompts de alta fidelidade para desenvolvedores
          </p>
        </div>
      </div>

      {/* Stats and Info */}
      <div className="flex items-center space-x-4">
        {/* Productivity metric */}
        <div className="hidden md:flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl text-xs font-mono text-gray-300 select-none">
          <Sparkles size={14} className="text-secondary" />
          <span>Prompts Gerados:</span>
          <span className="text-secondary font-bold font-outfit text-sm">
            {history.length}
          </span>
        </div>

        {/* Small version tag */}
        <div className="text-[11px] text-gray-500 font-mono hidden xs:block select-none">
          v1.0.0
        </div>
      </div>
    </header>
  );
}
