import React from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, AlertCircle } from 'lucide-react';

export default function ContextForm() {
  const { activeTemplate, inputs, setInputs } = useApp();

  if (!activeTemplate) return null;

  // Lida com a mudança de valor em qualquer campo dinamicamente
  const handleFieldChange = (fieldName, value) => {
    setInputs(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
      {/* Cabeçalho do formulário */}
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div>
          <h3 className="text-xs font-mono font-semibold tracking-wider text-gray-400 uppercase">
            Parâmetros do Prompt
          </h3>
          <p className="text-[10px] text-gray-500 font-sans mt-0.5">
            Preencha as informações para compilar o prompt estruturado automaticamente
          </p>
        </div>
        <span className="text-[9px] font-mono px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-md">
          {activeTemplate.name}
        </span>
      </div>

      {/* Inputs Dinâmicos */}
      <div className="space-y-4 text-left">
        {activeTemplate.fields.map((field) => {
          const value = inputs[field.name] !== undefined ? inputs[field.name] : '';
          const isRequired = !!field.required;

          return (
            <div key={field.name} className="flex flex-col space-y-1.5 animate-fade-in">
              {/* Rótulo / Label */}
              <label className="text-xs font-semibold text-gray-300 flex items-center space-x-1 font-sans">
                <span>{field.label}</span>
                {isRequired && <span className="text-alert">*</span>}
              </label>

              {/* Renderização Condicional baseada no tipo do campo */}
              {field.type === 'codearea' && (
                <div className="relative group rounded-xl overflow-hidden border border-white/5 focus-within:border-primary/50 transition-colors shadow-inner">
                  <textarea
                    id={`field_${field.name}`}
                    value={value}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    rows={8}
                    className="w-full bg-gray-950/80 text-gray-200 placeholder-gray-600 font-mono text-xs p-4 focus:outline-none resize-y leading-relaxed code-scrollbar"
                  />
                  {/* Dica flutuante de tipo de código */}
                  <div className="absolute right-3 bottom-3 text-[9px] font-mono text-gray-600 select-none bg-black/40 px-2 py-0.5 rounded border border-white/5">
                    Editor Mono
                  </div>
                </div>
              )}

              {field.type === 'textarea' && (
                <textarea
                  id={`field_${field.name}`}
                  value={value}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  rows={4}
                  className="w-full bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 placeholder-gray-600 rounded-xl text-xs p-3 focus:outline-none resize-none leading-relaxed transition-colors shadow-inner"
                />
              )}

              {field.type === 'input' && (
                <input
                  type="text"
                  id={`field_${field.name}`}
                  value={value}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 placeholder-gray-600 rounded-xl text-xs px-3 py-2 focus:outline-none transition-colors shadow-inner"
                />
              )}

              {field.type === 'select' && (
                <div className="relative">
                  <select
                    id={`field_${field.name}`}
                    value={value}
                    onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    className="w-full appearance-none bg-gray-950/50 border border-white/5 focus:border-primary/50 text-gray-200 rounded-xl text-xs px-3 py-2 focus:outline-none cursor-pointer transition-colors shadow-inner font-sans"
                  >
                    {field.options.map(opt => (
                      <option key={opt} value={opt} className="bg-gray-900 text-gray-200">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {/* Seta customizada para o Select */}
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-500">
                    <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
