import textService from '../services/text.service.js';

class TextController {
  // Get all texts
  getAllTexts(req, res) {
    try {
      const texts = textService.getAllTexts();
      res.json({
        success: true,
        data: texts,
        total: texts.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get text by index
  getTextByIndex(req, res) {
    try {
      const index = parseInt(req.params.index);
      const text = textService.getTextByIndex(index);
      
      if (!text) {
        return res.status(404).json({
          success: false,
          error: 'Text not found'
        });
      }

      res.json({
        success: true,
        data: text
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Save translation
  saveTranslation(req, res) {
    try {
      const { key, translatedText } = req.body;
      
      if (!key || !translatedText) {
        return res.status(400).json({
          success: false,
          error: 'Key and translatedText are required'
        });
      }

      const result = textService.saveTranslation(key, translatedText);
      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get total count
  getTotalCount(req, res) {
    try {
      const total = textService.getTotalCount();
      res.json({
        success: true,
        total
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

export default new TextController();
