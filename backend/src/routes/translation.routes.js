import express from 'express';
import translationController from '../controllers/translation.controller.js';

const router = express.Router();

// Translate with Google
router.post('/google', translationController.translateWithGoogle);

// Translate with Groq AI (Remote)
router.post('/groq', translationController.translateWithGroq);

// Translate with Ollama (Local)
router.post('/ollama', translationController.translateWithOllama);

// Detect language
router.post('/detect-language', translationController.detectLanguage);

export default router;
