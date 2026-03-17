import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Text endpoints
export const textApi = {
  listFiles:() => api.get('/config/listfiles'),
  getAll: () => api.get('/texts'),
  getByIndex: (index) => api.get(`/texts/${index}`),
  save: (key, translatedText) => api.post('/texts/save', { key, translatedText }),
  getCount: () => api.get('/texts/meta/count')
};

// Translation endpoints
export const translationApi = {
  translateWithGoogle: (text, targetLang = 'pt') => 
    api.post('/translations/google', { text, targetLang }),
  
  translateWithGroq: (text, targetLang = 'pt-BR', apiToken = null) => 
    api.post('/translations/groq', { text, targetLang, apiToken }),
  
  detectLanguage: (text) => 
    api.post('/translations/detect-language', { text })
};

// State endpoints
export const stateApi = {
  getState: () => api.get('/state'),
  saveState: (state) => api.post('/state', state),
  updateIndex: (index) => api.patch('/state/index', { index }),
  updateSettings: (settings) => api.patch('/state/settings', settings),
  addToHistory: (entry) => api.post('/state/history', entry),
  getHistory: (limit = 50) => api.get('/state/history', { params: { limit } }),
  clearHistory: () => api.delete('/state/history'),
  getStatistics: () => api.get('/state/statistics'),
  updateStatistics: (engine) => api.post('/state/statistics', { engine }),
  resetState: () => api.post('/state/reset'),
  exportState: () => api.get('/state/export'),
  importState: (state) => api.post('/state/import', state)
};

export default api;
