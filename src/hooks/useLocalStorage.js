import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage(key, initialValue) {
  // Estado para armazenar o valor
  // Passa função para o useState para que a lógica ocorra apenas uma vez na inicialização
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Retorna o item parseado ou o valor inicial caso não exista
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Erro ao ler localStorage chave "${key}":`, error);
      return initialValue;
    }
  });

  // Retorna uma versão memorizada da função setter que persiste o novo valor no localStorage
  const setValue = useCallback((value) => {
    try {
      // Permite que o valor seja uma função de callback para ter o mesmo comportamento do useState padrão
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Atualiza o estado do React
      setStoredValue(valueToStore);
      
      // Salva no localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Erro ao gravar localStorage chave "${key}":`, error);
      
      // Tratamento de segurança contra QuotaExceededError (localStorage cheio)
      if (error instanceof DOMException && (
        error.code === 22 ||
        error.code === 1014 ||
        error.name === 'QuotaExceededError' ||
        error.name === 'NS_ERROR_DOM_QUOTA_REACHED'
      )) {
        alert('Aviso: O armazenamento local do navegador está cheio. Limpe o histórico para liberar espaço!');
      } else {
        alert('Aviso: Não foi possível salvar localmente devido a restrições do navegador (ex: modo anônimo severo).');
      }
    }
  }, [key, storedValue]);

  // Sincroniza abas do navegador: se a chave mudar em outra aba, atualiza o estado local reativamente
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.warn(`Erro ao sincronizar mudança do storage na chave "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}
