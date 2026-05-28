import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Copy, Check, Terminal, Share2, Clipboard, Layers } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PromptPreview() {
  const { generatedPrompt, setGeneratedPrompt, addHistoryItem } = useApp();
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimeoutRef = useRef(null);

  // Calcula estatísticas do prompt
  const stats = React.useMemo(() => {
    if (!generatedPrompt) return { chars: 0, words: 0, tokens: 0 };
    const chars = generatedPrompt.length;
    const words = generatedPrompt.trim().split(/\s+/).filter(Boolean).length;
    const tokens = Math.ceil(chars / 4); // Estimativa padrão informal de tokens
    return { chars, words, tokens };
  }, [generatedPrompt]);

  // Função para copiar o prompt e disparar micro-interações premiuns
  const handleCopy = async () => {
    if (!generatedPrompt || generatedPrompt.trim() === '') return;

    try {
      // 1. Copia para clipboard do sistema
      await navigator.clipboard.writeText(generatedPrompt);
      
      // 2. Registra a ação no histórico local
      addHistoryItem(generatedPrompt);

      // 3. Dispara explosão de confetes neon satisfatória
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#7C3AED', '#06B6D4', '#10B981'] // Cores da identidade visual (Violeta, Ciano, Esmeralda)
      });

      // 4. Ativa feedback visual do botão de cópia
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);

      // 5. Emite toast temporário
      setToastMessage('Prompt copiado! Cole no Gemini, ChatGPT ou Claude.');
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = setTimeout(() => setToastMessage(''), 4000);

    } catch (err) {
      console.error('Falha ao copiar prompt:', err);
      alert('Erro ao copiar o prompt para a área de transferência.');
    }
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Console Mockup Container */}
      <div className="flex-1 glass-panel rounded-2xl border border-white/5 overflow-hidden flex flex-col min-h-[400px]">
        {/* Console Header Bar */}
        <div className="bg-gray-950/80 px-4 py-3 border-b border-white/5 flex items-center justify-between select-none">
          <div className="flex items-center space-x-2">
            {/* Windows-style control dots */}
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-alert/30 border border-alert/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30 border border-yellow-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-accent/30 border border-accent/50" />
            </div>
            <span className="text-[10px] font-mono text-gray-500 flex items-center space-x-1 pl-2">
              <Terminal size={10} />
              <span>prompt_studio_output.txt</span>
            </span>
          </div>

          <div className="text-[9px] font-mono text-gray-600 bg-white/5 px-2 py-0.5 rounded border border-white/5">
            Editável
          </div>
        </div>

        {/* Console Display Area */}
        <div className="flex-1 relative bg-gray-950/40 p-4 font-mono text-xs flex flex-col">
          {generatedPrompt ? (
            <textarea
              value={generatedPrompt}
              onChange={(e) => setGeneratedPrompt(e.target.value)}
              className="w-full h-full flex-1 bg-transparent text-secondary placeholder-gray-700 focus:outline-none resize-none leading-relaxed code-scrollbar font-mono pr-2"
              spellCheck="false"
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 select-none animate-pulse">
              <Terminal size={32} className="text-gray-700 mb-2" />
              <p className="text-gray-500 font-sans text-xs">
                Aguardando parâmetros mínimos...
              </p>
              <p className="text-[10px] text-gray-600 font-sans mt-1 max-w-[240px]">
                Insira os códigos e contextos obrigatórios no formulário para gerar o prompt.
              </p>
            </div>
          )}
        </div>

        {/* Stats footer bar */}
        <div className="bg-gray-950/60 border-t border-white/5 py-2.5 px-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-gray-500 select-none">
          <div className="flex items-center space-x-4">
            <span>Caractere: <span className="text-gray-300">{stats.chars}</span></span>
            <span>Palavras: <span className="text-gray-300">{stats.words}</span></span>
            <span title="Cálculo aproximado baseado em 1 token para cada 4 caracteres">
              Tokens (Est.): <span className="text-gray-300">{stats.tokens}</span>
            </span>
          </div>
          <div>UTF-8</div>
        </div>
      </div>

      {/* Action Area */}
      <div>
        <button
          onClick={handleCopy}
          disabled={!generatedPrompt}
          className={`w-full group font-outfit text-sm font-bold flex items-center justify-center space-x-2 py-3 rounded-2xl border transition-all duration-300 shadow-lg ${
            !generatedPrompt
              ? 'bg-white/5 border-transparent text-gray-600 cursor-not-allowed'
              : copied
              ? 'bg-accent/10 border-accent/40 text-accent shadow-neonGreen/10'
              : 'bg-primary text-white border-transparent hover:bg-primary-hover shadow-neonViolet/10 hover:shadow-neonViolet/25'
          }`}
        >
          {copied ? (
            <>
              <Check size={16} className="animate-bounce" />
              <span>Prompt Copiado com Sucesso!</span>
            </>
          ) : (
            <>
              <Copy size={16} className="transition-transform group-hover:scale-110" />
              <span>Copiar Prompt para a Área de Transferência</span>
            </>
          )}
        </button>
      </div>

      {/* Toast Notification Banner (Slide-in) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-up glass-panel px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-accent/30 max-w-sm">
          <div className="bg-accent/20 text-accent p-1.5 rounded-lg flex items-center justify-center">
            <Clipboard size={14} />
          </div>
          <div className="text-left">
            <h4 className="text-xs font-semibold text-gray-200">Sucesso!</h4>
            <p className="text-[10px] text-gray-400 mt-0.5">{toastMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}
