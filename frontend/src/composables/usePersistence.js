import { ref, watch } from 'vue';
import { stateApi } from '../services/api';

const STORAGE_KEY = 'translator-state';

export function usePersistence() {
  const isSyncing = ref(false);
  const lastSyncTime = ref(null);

  // Salvar no LocalStorage (cache local)
  const saveToLocalStorage = (state) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  };

  // Carregar do LocalStorage
  const loadFromLocalStorage = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  };

  // Salvar no backend (persistência real)
  const saveToBackend = async (state) => {
    try {
      isSyncing.value = true;
      const response = await stateApi.saveState(state);
      lastSyncTime.value = new Date().toISOString();
      return response.data.data;
    } catch (error) {
      console.error('Error saving to backend:', error);
      throw error;
    } finally {
      isSyncing.value = false;
    }
  };

  // Carregar do backend
  const loadFromBackend = async () => {
    try {
      isSyncing.value = true;
      const response = await stateApi.getState();
      lastSyncTime.value = new Date().toISOString();
      return response.data.data;
    } catch (error) {
      console.error('Error loading from backend:', error);
      throw error;
    } finally {
      isSyncing.value = false;
    }
  };

  // Sincronizar: salvar em ambos
  const syncState = async (state) => {
    // Salvar localmente imediatamente (UX rápida)
    saveToLocalStorage(state);
    
    // Salvar no backend (persistência real)
    try {
      const savedState = await saveToBackend(state);
      return savedState;
    } catch (error) {
      console.warn('Backend save failed, using localStorage only:', error);
      return state;
    }
  };

  // Carregar estado: tenta backend primeiro, fallback para localStorage
  const loadState = async () => {
    try {
      // Tentar carregar do backend primeiro
      const backendState = await loadFromBackend();
      
      if (backendState) {
        // Atualizar cache local
        saveToLocalStorage(backendState);
        return backendState;
      }
    } catch (error) {
      console.warn('Backend load failed, using localStorage:', error);
    }
    
    // Fallback para localStorage se backend falhar
    return loadFromLocalStorage();
  };

  // Atualizar apenas índice (otimizado)
  const updateIndex = async (index) => {
    try {
      const response = await stateApi.updateIndex(index);
      const state = response.data.data;
      saveToLocalStorage(state);
      return state;
    } catch (error) {
      console.error('Error updating index:', error);
      throw error;
    }
  };

  // Atualizar configurações
  const updateSettings = async (settings) => {
    try {
      const response = await stateApi.updateSettings(settings);
      const state = response.data.data;
      saveToLocalStorage(state);
      return state;
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  };

  // Adicionar ao histórico
  const addToHistory = async (entry) => {
    try {
      const response = await stateApi.addToHistory(entry);
      const state = response.data.data;
      saveToLocalStorage(state);
      return state;
    } catch (error) {
      console.error('Error adding to history:', error);
      throw error;
    }
  };

  // Atualizar estatísticas
  const updateStatistics = async (engine) => {
    try {
      const response = await stateApi.updateStatistics(engine);
      const state = response.data.data;
      saveToLocalStorage(state);
      return state;
    } catch (error) {
      console.error('Error updating statistics:', error);
      throw error;
    }
  };

  // Resetar estado
  const resetState = async () => {
    try {
      const response = await stateApi.resetState();
      const state = response.data.data;
      saveToLocalStorage(state);
      localStorage.removeItem(STORAGE_KEY);
      return state;
    } catch (error) {
      console.error('Error resetting state:', error);
      throw error;
    }
  };

  // Limpar cache local
  const clearLocalCache = () => {
    localStorage.removeItem(STORAGE_KEY);
  };

  // Exportar estado
  const exportState = async () => {
    try {
      const response = await stateApi.exportState();
      return response.data;
    } catch (error) {
      console.error('Error exporting state:', error);
      throw error;
    }
  };

  // Importar estado
  const importState = async (state) => {
    try {
      const response = await stateApi.importState(state);
      const newState = response.data.data;
      saveToLocalStorage(newState);
      return newState;
    } catch (error) {
      console.error('Error importing state:', error);
      throw error;
    }
  };

  return {
    isSyncing,
    lastSyncTime,
    saveToLocalStorage,
    loadFromLocalStorage,
    saveToBackend,
    loadFromBackend,
    syncState,
    loadState,
    updateIndex,
    updateSettings,
    addToHistory,
    updateStatistics,
    resetState,
    clearLocalCache,
    exportState,
    importState
  };
}
