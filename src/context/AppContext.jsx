import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { builtInTemplates } from '../data/templates';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

export function AppProvider({ children }) {
  // 1. Estados persistidos no LocalStorage
  const [history, setHistory] = useLocalStorage('devprompt_studio_history', []);
  const [customTemplates, setCustomTemplates] = useLocalStorage('devprompt_studio_custom_templates', []);

  // 2. Estados em memória da aplicação
  const [activeTemplate, setActiveTemplateState] = useState(builtInTemplates[0]);
  const [inputs, setInputs] = useState({});
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  // 3. Combinação de templates embutidos com os customizados pelo usuário (hidratando as funções geradoras)
  const templates = useMemo(() => {
    const hydratedCustoms = customTemplates.map(ct => ({
      ...ct,
      generate: (inputs) => {
        let prompt = ct.templateText;
        ct.fields.forEach(field => {
          const val = inputs[field.name] || '';
          prompt = prompt.replace(new RegExp(`\\{\\{${field.name}\\}\\}`, 'g'), val);
        });
        return prompt;
      }
    }));
    return [...builtInTemplates, ...hydratedCustoms];
  }, [customTemplates]);

  // 4. Função auxiliar para redefinir inputs com os valores padrões do template ativo
  const resetInputsForTemplate = useCallback((template) => {
    const initialInputs = {};
    if (template && template.fields) {
      template.fields.forEach(field => {
        initialInputs[field.name] = field.defaultValue !== undefined ? field.defaultValue : '';
      });
    }
    setInputs(initialInputs);
    setGeneratedPrompt('');
  }, []);

  // Orquestra a alteração do template ativo
  const setActiveTemplate = useCallback((templateId) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      setActiveTemplateState(template);
      resetInputsForTemplate(template);
    }
  }, [templates, resetInputsForTemplate]);

  // 5. Motor de geração em tempo real (rodando como efeito reativo)
  useEffect(() => {
    if (!activeTemplate) return;
    
    // Verifica se os campos obrigatórios estão preenchidos para evitar geração incompleta
    const missingRequired = activeTemplate.fields.some(
      field => field.required && (!inputs[field.name] || inputs[field.name].toString().trim() === '')
    );

    if (missingRequired) {
      setGeneratedPrompt('');
      return;
    }

    try {
      const compiled = activeTemplate.generate(inputs);
      setGeneratedPrompt(compiled);
    } catch (error) {
      console.error('Erro ao processar interpolação de prompt:', error);
      setGeneratedPrompt('Erro ao compilar o prompt. Por favor, verifique as entradas.');
    }
  }, [inputs, activeTemplate]);

  // 6. Manipuladores de Templates Customizados
  const addCustomTemplate = useCallback((newTemplate) => {
    setCustomTemplates(prev => [newTemplate, ...prev]);
  }, [setCustomTemplates]);

  const deleteCustomTemplate = useCallback((templateId) => {
    setCustomTemplates(prev => prev.filter(t => t.id !== templateId));
    // Se o template apagado era o ativo, reseta para o primeiro built-in
    if (activeTemplate && activeTemplate.id === templateId) {
      setActiveTemplate(builtInTemplates[0].id);
    }
  }, [activeTemplate, setCustomTemplates, setActiveTemplate]);

  // 7. Manipuladores de Histórico
  const addHistoryItem = useCallback((generatedText, inputValues = inputs) => {
    if (!activeTemplate || !generatedText || generatedText.trim() === '') return;

    const newItem = {
      id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      templateId: activeTemplate.id,
      templateName: activeTemplate.name,
      timestamp: Date.now(),
      inputs: { ...inputValues },
      generatedText: generatedText
    };

    setHistory(prev => {
      // Limita o histórico aos últimos 100 itens
      const trimmed = [newItem, ...prev].slice(0, 100);
      return trimmed;
    });
  }, [activeTemplate, inputs, setHistory]);

  const deleteHistoryItem = useCallback((itemId) => {
    setHistory(prev => prev.filter(item => item.id !== itemId));
  }, [setHistory]);

  const clearAllHistory = useCallback(() => {
    setHistory([]);
  }, [setHistory]);

  // Carrega dados de um item do histórico de volta para a mesa de edição ativa
  const loadHistoryItem = useCallback((itemId) => {
    const item = history.find(h => h.id === itemId);
    if (!item) return false;

    // Acha o template correspondente (pode ser embutido ou customizado)
    const targetTemplate = templates.find(t => t.id === item.templateId);
    if (!targetTemplate) {
      alert('Aviso: O template associado a este item do histórico foi removido ou não existe mais.');
      return false;
    }

    setActiveTemplateState(targetTemplate);
    setInputs(item.inputs);
    setGeneratedPrompt(item.generatedText);
    return true;
  }, [history, templates]);

  // Inicializa inputs do primeiro template ao iniciar a aplicação
  useEffect(() => {
    if (activeTemplate) {
      resetInputsForTemplate(activeTemplate);
    }
  }, []);

  const value = useMemo(() => ({
    templates,
    customTemplates,
    history,
    activeTemplate,
    inputs,
    generatedPrompt,
    setInputs,
    setGeneratedPrompt,
    setActiveTemplate,
    addCustomTemplate,
    deleteCustomTemplate,
    addHistoryItem,
    deleteHistoryItem,
    clearAllHistory,
    loadHistoryItem
  }), [
    templates,
    customTemplates,
    history,
    activeTemplate,
    inputs,
    generatedPrompt,
    setInputs,
    setGeneratedPrompt,
    setActiveTemplate,
    addCustomTemplate,
    deleteCustomTemplate,
    addHistoryItem,
    deleteHistoryItem,
    clearAllHistory,
    loadHistoryItem
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de um AppProvider');
  }
  return context;
}
