import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TemplateSelector from './components/TemplateSelector';
import ContextForm from './components/ContextForm';
import PromptPreview from './components/PromptPreview';
import CustomTemplateModal from './components/CustomTemplateModal';

function AppContent() {
  const [isCustomTemplateOpen, setIsCustomTemplateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-darkBg text-gray-200 flex flex-col font-sans select-none">
      {/* Header */}
      <Header />

      {/* Main Workspace Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full h-full lg:max-h-[calc(100vh-73px)] overflow-hidden">
        {/* Sidebar (Histórico) */}
        <Sidebar onOpenCustomTemplate={() => setIsCustomTemplateOpen(true)} />

        {/* Dashboard de Edição e Pré-visualização */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6 flex flex-col md:flex-row md:space-x-6 md:space-y-0 h-full">
          {/* Seletor & Inputs (Esquerda - 55%) */}
          <div className="flex-1 md:w-[55%] flex flex-col space-y-5">
            <div>
              <h2 className="text-sm font-outfit font-semibold text-gray-400 uppercase tracking-wider mb-2 select-none text-left">
                Selecione o Tipo de Prompt
              </h2>
              <TemplateSelector />
            </div>

            <div className="flex-1">
              <ContextForm />
            </div>
          </div>

          {/* Console de Visualização (Direita - 45%) */}
          <div className="md:w-[45%] flex flex-col">
            <h2 className="text-sm font-outfit font-semibold text-gray-400 uppercase tracking-wider mb-2 select-none text-left">
              Console de Geração Reativa
            </h2>
            <div className="flex-1 min-h-[450px] md:min-h-0">
              <PromptPreview />
            </div>
          </div>
        </main>
      </div>

      {/* Overlay Modal para Templates do Usuário */}
      <CustomTemplateModal
        isOpen={isCustomTemplateOpen}
        onClose={() => setIsCustomTemplateOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
