import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { categories } from '../data/templates';
import * as Icons from 'lucide-react';

// Auxiliar para carregar dinamicamente qualquer ícone do Lucide por nome em string
function LucideIcon({ name, className, size = 16 }) {
  const IconComponent = Icons[name] || Icons.Terminal;
  return <IconComponent className={className} size={size} />;
}

export default function TemplateSelector() {
  const { templates, activeTemplate, setActiveTemplate, deleteCustomTemplate } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtra templates baseado na categoria e termo de busca
  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
      const matchesSearch = 
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [templates, selectedCategory, searchQuery]);

  return (
    <div className="space-y-4">
      {/* Barra de Filtros e Busca */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Categorias (Abas) */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium font-sans whitespace-nowrap transition-all duration-200 border ${
                selectedCategory === category.id
                  ? 'bg-primary/20 border-primary/40 text-primary shadow-neonViolet/5'
                  : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Input de Busca */}
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Buscar templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-950/60 border border-white/5 hover:border-white/10 focus:border-primary/50 text-gray-200 placeholder-gray-500 pl-9 pr-4 py-1.5 rounded-xl text-xs font-sans focus:outline-none transition-colors shadow-inner"
          />
          <Icons.Search className="absolute left-3 top-2 text-gray-500" size={14} />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2 text-gray-500 hover:text-white"
            >
              <Icons.X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Grid de Templates */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-12 px-4 border border-dashed border-white/5 rounded-2xl bg-white/[0.005]">
          <Icons.SearchX size={32} className="mx-auto text-gray-700 mb-2" />
          <p className="text-xs text-gray-400 font-sans">Nenhum template encontrado.</p>
          <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
            Experimente alterar o filtro de categoria ou a palavra buscada.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredTemplates.map((template) => {
            const isActive = activeTemplate && activeTemplate.id === template.id;
            const isCustom = !!template.isCustom;

            return (
              <div
                key={template.id}
                onClick={() => setActiveTemplate(template.id)}
                className={`group relative text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-primary/5 border-primary/50 shadow-neonViolet'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                {/* Cabeçalho do Card */}
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl flex items-center justify-center ${
                    isActive 
                      ? 'bg-primary/20 text-primary' 
                      : 'bg-white/5 text-gray-400 group-hover:text-white group-hover:bg-white/10'
                  } transition-colors`}>
                    <LucideIcon name={template.icon} size={16} />
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {/* Badge Customizado */}
                    {isCustom && (
                      <span className="text-[8px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded-md border border-secondary/30 bg-secondary/10 text-secondary">
                        Custom
                      </span>
                    )}
                    
                    {/* Botão de Excluir Custom Template */}
                    {isCustom && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Evita ativar o template ao clicar no botão
                          if (confirm('Deseja excluir permanentemente este template customizado?')) {
                            deleteCustomTemplate(template.id);
                          }
                        }}
                        className="text-gray-500 hover:text-alert p-1 rounded hover:bg-white/5 transition-colors"
                        title="Excluir template"
                      >
                        <Icons.Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Info */}
                <h3 className={`text-xs font-semibold font-outfit ${isActive ? 'text-primary' : 'text-gray-200'} mb-1`}>
                  {template.name}
                </h3>
                <p className="text-[10px] text-gray-400 leading-relaxed font-sans line-clamp-2">
                  {template.description}
                </p>

                {/* Glow Radial Hover effect */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none border border-transparent group-hover:border-primary/10 transition-all duration-300" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
