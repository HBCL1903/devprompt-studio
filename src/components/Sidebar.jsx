import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Clock, RotateCcw, HelpCircle, FileText } from 'lucide-react';

export default function Sidebar({ onOpenCustomTemplate }) {
  const { 
    history, 
    clearAllHistory, 
    deleteHistoryItem, 
    loadHistoryItem, 
    activeTemplate 
  } = useApp();

  const [confirmClear, setConfirmClear] = useState(false);

  // Formata o timestamp de forma amigável em Português
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    // Verifica se é hoje
    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
      return `Hoje às ${hours}:${minutes}`;
    }
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${day}/${month} às ${hours}:${minutes}`;
  };

  const handleClearHistory = () => {
    if (confirmClear) {
      clearAllHistory();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000); // Reseta confirmação em 3 segundos
    }
  };

  return (
    <aside className="w-full lg:w-80 flex flex-col border-r border-white/5 bg-gray-950/40 h-full max-h-screen">
      {/* Botão de Criar Template Customizado */}
      <div className="p-4 border-b border-white/5">
        <button
          onClick={onOpenCustomTemplate}
          className="w-full group bg-primary/10 border border-primary/30 hover:border-primary/60 text-primary hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-neonViolet/5 hover:shadow-neonViolet/10 hover:bg-primary/20"
        >
          <Plus size={16} className="transition-transform group-hover:rotate-90" />
          <span>Criar Template Customizado</span>
        </button>
      </div>

      {/* Histórico Timeline */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-mono font-semibold tracking-wider text-gray-500 uppercase flex items-center space-x-2 select-none">
            <Clock size={12} />
            <span>Histórico Local</span>
          </h2>
          
          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              className={`text-[10px] font-mono px-2 py-0.5 rounded transition-all duration-300 flex items-center space-x-1 ${
                confirmClear 
                  ? 'bg-alert text-white' 
                  : 'text-gray-500 hover:text-alert hover:bg-white/5'
              }`}
            >
              <Trash2 size={10} />
              <span>{confirmClear ? 'Confirmar?' : 'Limpar Tudo'}</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-8 px-4 border border-dashed border-white/5 rounded-2xl bg-white/[0.01]">
            <Clock size={28} className="mx-auto text-gray-700 mb-2" />
            <p className="text-xs text-gray-500">Nenhum prompt copiado ainda.</p>
            <p className="text-[10px] text-gray-600 mt-1 leading-relaxed">
              Ao preencher um template e copiar o prompt gerado, ele aparecerá aqui para você reutilizar.
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-[400px] lg:max-h-none overflow-y-auto pr-1">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => loadHistoryItem(item.id)}
                className="group relative text-left p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 cursor-pointer transition-all duration-200 animate-slide-up flex flex-col space-y-1"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-mono font-medium text-gray-400 group-hover:text-primary transition-colors">
                    {item.templateName}
                  </span>
                  
                  {/* Botão de Exclusão Individual */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Evita carregar o item ao clicar na lixeira
                      deleteHistoryItem(item.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-alert p-1 rounded hover:bg-white/5 transition-all duration-200"
                    title="Excluir do histórico"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>

                <div className="text-xs text-gray-500 truncate pr-6 select-none font-mono">
                  {Object.values(item.inputs)[0] || 'Sem dados'}
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px] text-gray-600">
                  <span className="font-mono">{formatTime(item.timestamp)}</span>
                  <span className="opacity-0 group-hover:opacity-100 text-primary font-mono text-[9px] flex items-center space-x-0.5 transition-opacity">
                    <RotateCcw size={8} />
                    <span>Carregar</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Rodapé */}
      <div className="p-4 border-t border-white/5 bg-gray-950/20 text-[10px] text-gray-600 leading-relaxed space-y-1">
        <div className="flex items-center space-x-1.5 font-mono text-[9px] text-gray-500 mb-1">
          <HelpCircle size={10} />
          <span>Privacidade Local Garantida</span>
        </div>
        <p>Todos os códigos e prompts são processados estritamente na sua máquina local.</p>
        <p className="text-gray-700">Nenhum dado é coletado ou transmitido para servidores.</p>
      </div>
    </aside>
  );
}
