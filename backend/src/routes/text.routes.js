import express from 'express';
import textController from '../controllers/text.controller.js';

const router = express.Router();

// Get all texts
router.get('/', textController.getAllTexts);

// Get text by index
router.get('/:index', textController.getTextByIndex);

// Save translation
router.post('/save', textController.saveTranslation);

// Get total count
router.get('/meta/count', textController.getTotalCount);

export default router;
