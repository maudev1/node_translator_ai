import stateService from './state.service.js';
import dotenv from 'dotenv';

dotenv.config();

class ConfigService {
  constructor() {
    this.stateCache = null;
    this.cacheTime = null;
    this.cacheDuration = 5000; // Cache por 5 segundos
  }

  /**
   * Get state with caching to avoid multiple file reads
   */
  getState() {
    const now = Date.now();
    
    // Use cache if still valid
    if (this.stateCache && this.cacheTime && (now - this.cacheTime) < this.cacheDuration) {
      return this.stateCache;
    }
    
    // Refresh cache
    try {
      this.stateCache = stateService.getState();
      this.cacheTime = now;
      return this.stateCache;
    } catch (error) {
      console.error('Error loading state for config:', error);
      return null;
    }
  }

  /**
   * Invalidate cache (call this when state is updated)
   */
  invalidateCache() {
    this.stateCache = null;
    this.cacheTime = null;
  }

  /**
   * Get Groq API key from state or environment
   * Priority: State > Environment Variable
   */
  getGroqApiKey() {
    const state = this.getState();
    
    // Try to get from state first
    if (state?.settings?.groqApiToken && state.settings.groqApiToken.trim() !== '') {
      return state.settings.groqApiToken;
    }
    
    // Fallback to environment variable
    return process.env.GROQ_API_KEY || null;
  }

  /**
   * 
   * Game Directory
   * 
   * 
   */
  getGameDirectory() {
    const state = this.getState();
    
    // Try to get from state first
    if (state?.settings?.gameDirectory && state.settings.gameDirectory.trim() !== '') {
      return state.settings.gameDirectory;
    }
    
    // Fallback to environment variable
    return process.env.GROQ_API_KEY || null;
  }
  /**
   * 
   * @returns 
   * Game target language
   * 
   */

  getTargetLanguage(){
    const state = this.getState();

    if(state?.settings?.targetLanguage && state.settings.targetLanguage.trim() !== ''){
      return {localeId:state.settings.targetLanguage, languageName:state.settings.language};
    }
  }

  /**
   * Get Ollama URL from state or environment
   */
  getOllamaUrl() {
    const state = this.getState();
    
    if (state?.settings?.ollamaUrl && state.settings.ollamaUrl.trim() !== '') {
      return state.settings.ollamaUrl;
    }
    
    return process.env.OLLAMA_URL || 'http://localhost:11434';
  }

  /**
   * Get target language from state
   */
  getTargetLanguage() {
    const state = this.getState();
    return state?.settings?.targetLanguage || 'pt-BR';
  }

  /**
   * Get default translation engine from state
   */
  getDefaultEngine() {
    const state = this.getState();
    return state?.settings?.defaultTranslationEngine || 'google';
  }

  /**
   * Get auto-save setting from state
   */
  getAutoSave() {
    const state = this.getState();
    return state?.settings?.autoSave || false;
  }

  /**
   * Get all settings from state
   */
  getAllSettings() {
    const state = this.getState();
    return state?.settings || {
      autoSave: false,
      defaultTranslationEngine: 'google',
      targetLanguage: 'pt-BR',
      groqApiToken: ''
    };
  }

  /**
   * Get custom setting by key
   * @param {string} key - Setting key with dot notation (e.g., 'settings.groqApiToken')
   * @param {any} defaultValue - Default value if not found
   */
  get(key, defaultValue = null) {
    const state = this.getState();
    
    if (!state) return defaultValue;
    
    // Support dot notation
    const keys = key.split('.');
    let value = state;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return defaultValue;
      }
    }
    
    return value !== undefined ? value : defaultValue;
  }

  /**
   * Check if a setting exists and has a value
   */
  has(key) {
    const value = this.get(key);
    return value !== null && value !== undefined && value !== '';
  }

  /**
   * Get environment variable with fallback
   */
  getEnv(key, defaultValue = null) {
    return process.env[key] || defaultValue;
  }

  /**
   * Merge state settings with environment variables
   * State takes precedence
   */
  getMergedConfig() {
    const stateSettings = this.getAllSettings();
    
    return {
      groqApiKey: this.getGroqApiKey(),
      ollamaUrl: this.getOllamaUrl(),
      targetLanguage: this.getTargetLanguage(),
      defaultEngine: this.getDefaultEngine(),
      autoSave: this.getAutoSave(),
      port: this.getEnv('PORT', 3000),
      nodeEnv: this.getEnv('NODE_ENV', 'development'),
      inputFile: this.getEnv('INPUT_FILE', './data/input/strings.properties'),
      getGameDirectory:getGameDirectory(),
      // outputFile: this.getEnv('OUTPUT_FILE', './data/output/strings.properties'),
      stateFile: this.getEnv('STATE_FILE', './data/state.json'),
      ...stateSettings
    };
  }

  /**
   * State get filename selected
   */
  selectedFile() {
    const state = this.getState();

    return state?.settings?.selectedFile || null;
  }

  /**
   * Validate if required configurations are present
   */
  validate() {
    const errors = [];
    
    // Check if at least one translation method is configured
    if (!this.getGroqApiKey()) {
      errors.push('Warning: No Groq API key configured. AI Remote translation will not work.');
    }
    
    return {
      valid: errors.length === 0,
      errors,
      warnings: errors
    };
  }

  /**
   * Get configuration summary for debugging
   */
  getSummary() {
    return {
      groqApiKey: this.has('settings.groqApiToken') ? '***configured***' : 'not configured',
      targetLanguage: this.getTargetLanguage(),
      defaultEngine: this.getDefaultEngine(),
      autoSave: this.getAutoSave(),
      stateLoaded: this.getState() !== null,
    };
  }
}

export default new ConfigService();
