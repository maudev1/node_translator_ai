import express from 'express';
import configController from '../controllers/config.controller.js';

const router = express.Router();

// Get configuration summary
router.get('/', configController.getConfig);

// Get configuration status
router.get('/status', configController.getStatus);

// Get specific configuration value
router.get('/value/:key', configController.getValue);

// Invalidate cache
router.post('/invalidate-cache', configController.invalidateCache);

// Upload translations files
router.post('/uploadfile', configController.uploadFile);

// List Uploaded files
router.get('/listfiles', configController.listFiles);


export default router;
