import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Save, HelpCircle, Code } from 'lucide-react';

export default function CustomTemplateModal({ isOpen, onClose }) {
  const { addCustomTemplate, setActiveTemplate } = useApp();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('refactoring');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('Sparkles');
  const [templateText, setTemplateText] = useState(
    'Você é um Engenheiro de Software especialista em {{linguagem}}.\n\nAnalise o seguinte código:\n```\n{{codigo_fonte}}\n```\n\nPor favor, execute a seguinte tarefa:\n{{tarefa}}'
  );

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !templateText.trim()) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // 1. Extrai placeholders usando Regex (ex: {{linguagem}} -> linguagem)
    const regex = /\{\{([^}]+)\}\}/g;
    const placeholders = [];
    let match;

    while ((match = regex.exec(templateText)) !== null) {
      const fieldName = match[1].trim();
      if (!placeholders.includes(fieldName)) {
        placeholders.push(fieldName);
      }
    }

    if (placeholders.length === 0) {
      alert('Aviso: Seu template não possui variáveis em chaves duplas (ex: {{codigo}}). Crie pelo menos uma variável!');
      return;
    }

    // 2. Mapeia placeholders para tipos inteligentes de campos
    const fieldsArray = placeholders.map(phName => {
      const lowerPh = phName.toLowerCase();
      
      let type = 'input'; // Padrão
      let label = phName.charAt(0).toUpperCase() + phName.slice(1).replace(/_/g, ' ');
      let placeholder = `Insira o valor para ${label.toLowerCase()}...`;

      if (lowerPh.includes('code') || lowerPh.includes('codigo') || lowerPh.includes('fonte') || lowerPh.includes('source')) {
        type = 'codearea';
        placeholder = '// Cole o código fonte correspondente aqui...';
      } else if (lowerPh.includes('error') || lowerPh.includes('log') || lowerPh.includes('behavior') || lowerPh.includes('comportamento') || lowerPh.includes('desc') || lowerPh.includes('tarefa') || lowerPh.includes('context')) {
        type = 'textarea';
        placeholder = `Insira os detalhes de ${label.toLowerCase()}...`;
      }

      return {
        name: phName,
        type,
        label,
        placeholder,
        required: true
      };
    });

    // 3. Cria a estrutura do custom template para gravação segura em LocalStorage
    const customTemplateId = `custom_${Date.now()}`;
    const newCustomTemplate = {
      id: customTemplateId,
      name: name.trim(),
      category,
      description: description.trim(),
      icon,
      isCustom: true,
      fields: fieldsArray,
      templateText: templateText.trim() // Salva o texto base para hidratação reativa
    };

    // 4. Salva no contexto
    addCustomTemplate(newCustomTemplate);

    // 5. Ativa imediatamente o novo template criado e fecha o modal
    setTimeout(() => {
      setActiveTemplate(customTemplateId);
    }, 50);

    onClose();

    // Reseta o estado local
    setName('');
    setCategory('refactoring');
    setDescription('');
    setIcon('Sparkles');
    setTemplateText('Você é um Engenheiro de Software especialista em {{linguagem}}.\n\nAnalise o seguinte código:\n```\n{{codigo_fonte}}\n```\n\nPor favor, execute a seguinte tarefa:\n{{tarefa}}');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      {/* Container do modal */}
      <div className="relative w-full max-w-lg glass-panel rounded-3xl border border-white/10 flex flex-col max-h-[90vh] overflow-hidden animate-slide-up shadow-2xl">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gray-950/80 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-primary/20 p-1.5 rounded-lg text-primary">
              <Code size={16} />
            </div>
            <h2 className="font-outfit font-bold text-sm text-gray-200">
              Criar Novo Template Customizado
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-left">
          
          {/* Nome e Categoria */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-1.5">
              <label className="text-[11px] font-semibold text-gray-400">Nome do Template *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Revisor de Pull Requests"
                className="w-full bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 placeholder-gray-600 rounded-xl text-xs px-3 py-2 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="text-[11px] font-semibold text-gray-400">Categoria *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 rounded-xl text-xs px-3 py-2 focus:outline-none cursor-pointer transition-colors"
              >
                <option value="refactoring">Refatoração</option>
                <option value="debug">Debug</option>
                <option value="tests">Testes</option>
                <option value="docs">Documentação</option>
                <option value="architecture">Arquitetura</option>
              </select>
            </div>
          </div>

          {/* Descrição */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[11px] font-semibold text-gray-400">Descrição Curta *</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Analise e forneça feedbacks construtivos sobre a qualidade de código em PRs."
              className="w-full bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 placeholder-gray-600 rounded-xl text-xs px-3 py-2 focus:outline-none transition-colors"
            />
          </div>

          {/* Escolha do Ícone */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[11px] font-semibold text-gray-400">Ícone Representativo</label>
            <select
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="w-full bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 rounded-xl text-xs px-3 py-2 focus:outline-none cursor-pointer transition-colors"
            >
              <option value="Sparkles">Estrela (Sparkles)</option>
              <option value="Bug">Inseto (Bug)</option>
              <option value="ShieldCheck">Escudo (ShieldCheck)</option>
              <option value="BookOpen">Livro (BookOpen)</option>
              <option value="GitBranch">Git (GitBranch)</option>
              <option value="Terminal">Terminal (Terminal)</option>
            </select>
          </div>

          {/* Prompt Base com Placeholders */}
          <div className="flex flex-col space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-gray-400">Prompt Estruturado Base *</label>
              <div className="group relative flex items-center text-gray-500 hover:text-white cursor-help">
                <HelpCircle size={12} />
                <span className="absolute bottom-full right-0 w-64 bg-gray-900 text-gray-300 text-[9px] leading-relaxed p-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity border border-white/5 pointer-events-none select-none z-10">
                  Defina as variáveis dinâmicas usando chaves duplas. Exemplo: <b className="text-primary font-mono">&#123;&#123;meu_codigo&#125;&#125;</b>. O sistema criará campos de entrada para cada uma delas automaticamente!
                </span>
              </div>
            </div>
            
            <textarea
              required
              value={templateText}
              onChange={(e) => setTemplateText(e.target.value)}
              rows={8}
              placeholder="Digite o escopo geral do prompt usando placeholders entre {{}}..."
              className="w-full bg-gray-950/80 border border-white/5 focus:border-primary/50 text-gray-200 placeholder-gray-700 font-mono text-xs p-3.5 focus:outline-none resize-none leading-relaxed code-scrollbar"
            />
          </div>

          {/* Rodapé de Ações */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-white/5">
            <button
              type="button"
              onClick={onClose}
              className="bg-white/5 border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-colors shadow-neonViolet/10 hover:shadow-neonViolet/25"
            >
              <Save size={14} />
              <span>Salvar Template</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
