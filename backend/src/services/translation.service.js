import fetch from 'node-fetch';
import configService from './config.service.js';

class TranslationService {
  constructor() {
    this.groqApiUrl = 'https://api.groq.com/openai/v1/chat/completions';
  }

  /**
   * Get Groq API key with priority: parameter > state > environment
   */
  getGroqApiKey(apiToken = null) {
    // 1. Use provided token if available
    if (apiToken && apiToken.trim() !== '') {
      return apiToken;
    }
    
    // 2. Try to get from state (user configuration)
    const stateToken = configService.getGroqApiKey();
    if (stateToken && stateToken.trim() !== '') {
      return stateToken;
    }
    
    // 3. Fallback to environment variable (for backwards compatibility)
    return process.env.GROQ_API_KEY || null;
  }

  // Google Translate (usando API não oficial)
  async translateWithGoogle(text, targetLang = 'pt') {
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data && data[0]) {
        return data[0].map(item => item[0]).join('');
      }
      
      throw new Error('Translation failed');
    } catch (error) {
      throw new Error(`Google Translate error: ${error.message}`);
    }
  }

  // Tradução com Groq (IA Remota)
  async translateWithGroq(text, targetLang = 'pt-BR', apiToken = null) {
    try {
      // Get API token with priority system
      const token = this.getGroqApiKey(apiToken);
      
      if (!token) {
        throw new Error('Groq API token is required. Please configure it in settings or environment variables.');
      }

      // Convert IETF language code to natural language for better AI understanding
      const languageMap = {
        'pt-BR': 'Brazilian Portuguese',
        'pt-PT': 'European Portuguese',
        'en-US': 'American English',
        'en-GB': 'British English',
        'es-ES': 'Spanish (Spain)',
        'es-MX': 'Mexican Spanish',
        'fr-FR': 'French',
        'de-DE': 'German',
        'it-IT': 'Italian',
        'zh-CN': 'Simplified Chinese',
        'zh-TW': 'Traditional Chinese',
        'ja-JP': 'Japanese',
        'ko-KR': 'Korean',
        'ru-RU': 'Russian',
        'ar-SA': 'Arabic'
      };

      const targetLanguageName = languageMap[targetLang] || targetLang;
      
      const instructions = `Translate the following content to ${targetLanguageName}. Return ONLY the translated text. Do not add explanations, comments, notes, or any extra text. Do not alter the original meaning. Do not include introductions, quotes, or notes. Just the direct translation of the provided content.`;
      
      const messages = [
        { role: "system", content: instructions },
        { role: "user", content: text }
      ];

      const response = await fetch(this.groqApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: messages,
          temperature: 0.5,
          stream: false
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices[0]) {
        return data.choices[0].message.content;
      }
      
      throw new Error('Groq translation failed');
    } catch (error) {
      throw new Error(`Groq API error: ${error.message}`);
    }
  }

  // Tradução com Ollama (IA Local - Mistral)
  async translateWithOllama(text, targetLang = 'pt-BR') {
    try {
      // Get Ollama URL from config service
      const ollamaUrl = configService.getOllamaUrl();
      
      const languageMap = {
        'pt-BR': 'Brazilian Portuguese',
        'pt-PT': 'European Portuguese',
        'en-US': 'American English',
        'en-GB': 'British English',
        'es-ES': 'Spanish (Spain)',
        'es-MX': 'Mexican Spanish',
        'fr-FR': 'French',
        'de-DE': 'German',
        'it-IT': 'Italian'
      };

      const targetLanguageName = languageMap[targetLang] || targetLang;
      const instructions = `Translate the following content to ${targetLanguageName}. Return ONLY the translated text. Do not add explanations, comments, notes, or any extra text. Do not alter the original meaning. Do not include introductions, quotes, or notes. Just the direct translation of the provided content.`;
      
      const response = await fetch(`${ollamaUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "mistral:7b",
          messages: [
            { role: "system", content: instructions },
            { role: "user", content: text }
          ],
          stream: false
        })
      });

      const data = await response.json();
      
      if (data.message && data.message.content) {
        return data.message.content;
      }
      
      throw new Error('Ollama translation failed');
    } catch (error) {
      throw new Error(`Ollama error: ${error.message}. Make sure Ollama is running locally.`);
    }
  }

  // Detectar idioma com IA
  async detectLanguage(text) {
    try {
      const token = this.getGroqApiKey();
      
      if (!token) {
        console.warn('No Groq API key available for language detection');
        return 'unknown';
      }
      
      const instructions = "Detect the language of the following text. For English respond 'en', for Portuguese respond 'pt'. Respond only with the language code, without explanations.";
      
      const messages = [
        { role: "system", content: instructions },
        { role: "user", content: text }
      ];

      const response = await fetch(this.groqApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: messages,
          temperature: 0.3,
          stream: false
        })
      });

      const data = await response.json();
      
      if (data.choices && data.choices[0]) {
        return data.choices[0].message.content.trim().toLowerCase();
      }
      
      return 'unknown';
    } catch (error) {
      console.error('Language detection error:', error);
      return 'unknown';
    }
  }

  /**
   * Get service status - useful for debugging
   */
  getStatus() {
    return {
      groqConfigured: !!this.getGroqApiKey(),
      groqSource: this.getGroqApiKey() ? 
        (configService.has('settings.groqApiToken') ? 'state' : 'environment') : 
        'not configured',
      ollamaUrl: configService.getOllamaUrl(),
      defaultLanguage: configService.getTargetLanguage(),
      defaultEngine: configService.getDefaultEngine()
    };
  }
}

export default new TranslationService();
