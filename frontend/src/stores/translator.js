import { defineStore } from 'pinia';
import { textApi, translationApi } from '../services/api';
import { usePersistence } from '../composables/usePersistence';

const persistence = usePersistence();

export const useTranslatorStore = defineStore('translator', {
  state: () => ({
    texts: [],
    currentIndex: 0,
    currentText: null,
    totalTexts: 0,
    loading: false,
    error: null,
    files:[],
    settings: {
      autoSave: false,
      defaultTranslationEngine: 'google',
      targetLanguage: 'pt-BR',
      groqApiToken: '',
      gameDirectory:''
    },
    statistics: {
      totalTranslations: 0,
      translationsByEngine: {
        google: 0,
        groq: 0
      },
      lastTranslationDate: null
    },
    history: [],
    isStateLoaded: false
  }),

  getters: {
    currentProgress: (state) => `${state.currentIndex + 1} / ${state.totalTexts}`,
    hasNext: (state) => state.currentIndex < state.totalTexts - 1,
    hasPrevious: (state) => state.currentIndex > 0,
    progressPercentage: (state) => 
      state.totalTexts > 0 ? ((state.currentIndex + 1) / state.totalTexts) * 100 : 0
  },

  actions: {
    // Carregar estado salvo
    async loadPersistedState() {
      try {
        const state = await persistence.loadState();
        
        if (state) {
          this.currentIndex = state.currentIndex || 0;
          this.settings = state.settings || this.settings;
          this.statistics = state.statistics || this.statistics;
          this.history = state.history || [];
        }
        
        this.isStateLoaded = true;
      } catch (error) {
        console.error('Error loading persisted state:', error);
        this.isStateLoaded = true;
      }
    },

    // Salvar estado completo
    async saveState() {
      const state = {
        currentIndex: this.currentIndex,
        settings: this.settings,
        statistics: this.statistics,
        history: this.history
      };
      
      try {
        await persistence.syncState(state);
      } catch (error) {
        console.error('Error saving state:', error);
      }
    },

    async listAllInputFiles() {
      this.loading = true;
      this.error = null;
      try {
        const response = await textApi.listFiles();

        console.log(response)

        this.files = response.data.filesList;
        
        // Carregar estado persistido antes de definir o texto atual
        // if (!this.isStateLoaded) {
        //   await this.loadPersistedState();
        // }
        
        // if (this.texts.length > 0) {
        //   this.currentText = this.texts[this.currentIndex] || this.texts[0];
        // }
      } catch (error) {
        console.log('deu erro aqui');
        // this.error = error.response?.data?.error || 'Error loading texts';
        // console.error('Error loading texts:', error);
      } finally {
        this.loading = false;
      }
    },

    async loadAllTexts() {
      this.loading = true;
      this.error = null;
      try {
        const response = await textApi.getAll();
        this.texts = response.data.data;
        this.totalTexts = response.data.total;
        
        // Carregar estado persistido antes de definir o texto atual
        if (!this.isStateLoaded) {
          await this.loadPersistedState();
        }
        
        if (this.texts.length > 0) {
          this.currentText = this.texts[this.currentIndex] || this.texts[0];
        }
      } catch (error) {
        this.error = error.response?.data?.error || 'Error loading texts';
        console.error('Error loading texts:', error);
      } finally {
        this.loading = false;
      }
    },

    async loadTextByIndex(index) {
      if (index < 0 || index >= this.totalTexts) return;
      
      this.loading = true;
      this.error = null;
      try {
        const response = await textApi.getByIndex(index);
        this.currentText = response.data.data;
        this.currentIndex = index;
        
        // Persistir índice atualizado
        await persistence.updateIndex(index);
      } catch (error) {
        this.error = error.response?.data?.error || 'Error loading text';
        console.error('Error loading text:', error);
      } finally {
        this.loading = false;
      }
    },

    async saveTranslation(key, translatedText) {
      this.loading = true;
      this.error = null;
      try {
        await textApi.save(key, translatedText);
        
        // Adicionar ao histórico
        const historyEntry = {
          key,
          translatedText,
          index: this.currentIndex
        };
        
        await persistence.addToHistory(historyEntry);
        
        // Atualizar histórico local
        this.history.push({
          ...historyEntry,
          timestamp: new Date()
        });
        
        return true;
      } catch (error) {
        this.error = error.response?.data?.error || 'Error saving translation';
        console.error('Error saving translation:', error);
        return false;
      } finally {
        this.loading = false;
      }
    },

    async translateWithGoogle(text) {
      this.loading = true;
      this.error = null;
      try {
        const response = await translationApi.translateWithGoogle(text, this.settings.targetLanguage);
        
        // Atualizar estatísticas
        await persistence.updateStatistics('google');
        this.statistics.totalTranslations += 1;
        this.statistics.translationsByEngine.google += 1;
        this.statistics.lastTranslationDate = new Date();
        
        return response.data.translation;
      } catch (error) {
        this.error = error.response?.data?.error || 'Error with Google translation';
        console.error('Error with Google translation:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async translateWithGroq(text) {
      this.loading = true;
      this.error = null;
      try {
        const response = await translationApi.translateWithGroq(text, this.settings.targetLanguage, this.settings.groqApiToken);
        
        // Atualizar estatísticas
        await persistence.updateStatistics('groq');
        this.statistics.totalTranslations += 1;
        this.statistics.translationsByEngine.groq += 1;
        this.statistics.lastTranslationDate = new Date();
        
        return response.data.translation;
      } catch (error) {
        this.error = error.response?.data?.error || 'Error with AI Remote translation';
        console.error('Error with Groq translation:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async detectLanguage(text) {
      try {
        const response = await translationApi.detectLanguage(text);
        return response.data.language;
      } catch (error) {
        console.error('Error detecting language:', error);
        return 'unknown';
      }
    },

    nextText() {
      if (this.hasNext) {
        this.loadTextByIndex(this.currentIndex + 1);
      }
    },

    previousText() {
      if (this.hasPrevious) {
        this.loadTextByIndex(this.currentIndex - 1);
      }
    },

    async saveAndContinue(key, translatedText) {
      const saved = await this.saveTranslation(key, translatedText);
      if (saved && this.hasNext) {
        this.nextText();
      }
      return saved;
    },

    async reset() {
      await persistence.resetState();
      this.currentIndex = 0;
      this.history = [];
      this.loadTextByIndex(0);
    },

    async updateSettings(newSettings) {
      this.settings = {
        ...this.settings,
        ...newSettings
      };
      
      await persistence.updateSettings(this.settings);
    },

    toggleAutoMode() {
      this.settings.autoSave = !this.settings.autoSave;
      this.updateSettings(this.settings);
    }
  }
});
