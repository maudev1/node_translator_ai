import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class StateService {
  constructor() {
    this.stateFile = process.env.STATE_FILE || path.join(__dirname, '../../data/state.json');
    this.ensureStateFile();
  }

  ensureStateFile() {
    const dir = path.dirname(this.stateFile);
    
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    if (!fs.existsSync(this.stateFile)) {
      const initialState = {
        currentIndex: 0,
        lastAccessed: new Date().toISOString(),
        settings: {
          autoSave: false,
          defaultTranslationEngine: 'google',
          targetLanguage: 'pt-BR',
          language:'Portuguese',
          groqApiToken: ''
        },
        history: [],
        statistics: {
          totalTranslations: 0,
          translationsByEngine: {
            google: 0,
            groq: 0
          },
          lastTranslationDate: null
        }
      };
      
      this.saveState(initialState);
    }
  }

  getState() {
    try {
      const data = fs.readFileSync(this.stateFile, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading state:', error);
      return null;
    }
  }

  saveState(state) {
    try {
      const updatedState = {
        ...state,
        lastAccessed: new Date().toISOString()
      };
      
      fs.writeFileSync(this.stateFile, JSON.stringify(updatedState, null, 2), 'utf-8');
      return updatedState;
    } catch (error) {
      console.error('Error saving state:', error);
      throw new Error('Failed to save state');
    }
  }

  updateCurrentIndex(index) {
    const state = this.getState();
    state.currentIndex = index;
    return this.saveState(state);
  }

  updateSettings(settings) {
    const state = this.getState();
    state.settings = {
      ...state.settings,
      ...settings
    };
    return this.saveState(state);
  }

  addToHistory(entry) {
    const state = this.getState();
    
    // Limitar histórico a últimas 100 entradas
    if (state.history.length >= 100) {
      state.history = state.history.slice(-99);
    }
    
    state.history.push({
      ...entry,
      timestamp: new Date().toISOString()
    });
    
    return this.saveState(state);
  }

  updateStatistics(engine) {
    const state = this.getState();
    
    state.statistics.totalTranslations += 1;
    
    if (state.statistics.translationsByEngine[engine] !== undefined) {
      state.statistics.translationsByEngine[engine] += 1;
    }
    
    state.statistics.lastTranslationDate = new Date().toISOString();
    
    return this.saveState(state);
  }

  resetState() {
    const state = this.getState();
    state.currentIndex = 0;
    state.history = [];
    return this.saveState(state);
  }

  getHistory(limit = 50) {
    const state = this.getState();
    return state.history.slice(-limit).reverse();
  }

  getStatistics() {
    const state = this.getState();
    return state.statistics;
  }

  clearHistory() {
    const state = this.getState();
    state.history = [];
    return this.saveState(state);
  }

  exportState() {
    return this.getState();
  }

  importState(newState) {
    return this.saveState(newState);
  }
}

export default new StateService();
