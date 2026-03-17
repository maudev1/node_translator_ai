import translationService from '../services/translation.service.js';

class TranslationController {
  // Translate with Google
  async translateWithGoogle(req, res) {
    try {
      const { text, targetLang } = req.body;
      
      if (!text) {
        return res.status(400).json({
          success: false,
          error: 'Text is required'
        });
      }

      const translation = await translationService.translateWithGoogle(text, targetLang || 'pt');
      
      res.json({
        success: true,
        translation,
        method: 'google'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Translate with Groq AI (Remote)
  async translateWithGroq(req, res) {
    try {
      const { text, targetLang, apiToken } = req.body;
      
      if (!text) {
        return res.status(400).json({
          success: false,
          error: 'Text is required'
        });
      }

      const translation = await translationService.translateWithGroq(text, targetLang, apiToken);
      
      res.json({
        success: true,
        translation,
        method: 'groq'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Translate with Ollama (Local)
  async translateWithOllama(req, res) {
    try {
      const { text, targetLang } = req.body;
      
      if (!text) {
        return res.status(400).json({
          success: false,
          error: 'Text is required'
        });
      }

      const translation = await translationService.translateWithOllama(text, targetLang);
      
      res.json({
        success: true,
        translation,
        method: 'ollama'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Detect language
  async detectLanguage(req, res) {
    try {
      const { text } = req.body;
      
      if (!text) {
        return res.status(400).json({
          success: false,
          error: 'Text is required'
        });
      }

      const language = await translationService.detectLanguage(text);
      
      res.json({
        success: true,
        language
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

export default new TranslationController();
