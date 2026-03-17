import express from 'express';
import stateController from '../controllers/state.controller.js';

const router = express.Router();

// Get current state
router.get('/', stateController.getState);

// Save complete state
router.post('/', stateController.saveState);

// Update current index
router.patch('/index', stateController.updateIndex);

// Update settings
router.patch('/settings', stateController.updateSettings);

// History routes
router.post('/history', stateController.addToHistory);
router.get('/history', stateController.getHistory);
router.delete('/history', stateController.clearHistory);

// Statistics routes
router.get('/statistics', stateController.getStatistics);
router.post('/statistics', stateController.updateStatistics);

// Reset state
router.post('/reset', stateController.resetState);

// Export/Import
router.get('/export', stateController.exportState);
router.post('/import', stateController.importState);

export default router;
