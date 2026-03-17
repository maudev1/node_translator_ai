import stateService from '../services/state.service.js';
import configService from '../services/config.service.js';

class StateController {
  // Get current state
  getState(req, res) {
    try {
      const state = stateService.getState();
      res.json({
        success: true,
        data: state
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Save complete state
  saveState(req, res) {
    try {
      const state = req.body;
      const savedState = stateService.saveState(state);
      
      // Invalidate config cache when state changes
      configService.invalidateCache();
      
      res.json({
        success: true,
        data: savedState,
        message: 'State saved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Update current index
  updateIndex(req, res) {
    try {
      const { index } = req.body;
      
      if (index === undefined || index === null) {
        return res.status(400).json({
          success: false,
          error: 'Index is required'
        });
      }

      const state = stateService.updateCurrentIndex(parseInt(index));
      
      res.json({
        success: true,
        data: state,
        message: 'Index updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Update settings
  updateSettings(req, res) {
    try {
      const settings = req.body;
      const state = stateService.updateSettings(settings);
      
      // Invalidate config cache when settings change
      configService.invalidateCache();
      
      res.json({
        success: true,
        data: state,
        message: 'Settings updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Add to history
  addToHistory(req, res) {
    try {
      const entry = req.body;
      const state = stateService.addToHistory(entry);
      
      res.json({
        success: true,
        data: state,
        message: 'Added to history'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get history
  getHistory(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 50;
      const history = stateService.getHistory(limit);
      
      res.json({
        success: true,
        data: history
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Clear history
  clearHistory(req, res) {
    try {
      const state = stateService.clearHistory();
      
      res.json({
        success: true,
        data: state,
        message: 'History cleared'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get statistics
  getStatistics(req, res) {
    try {
      const statistics = stateService.getStatistics();
      
      res.json({
        success: true,
        data: statistics
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Update statistics
  updateStatistics(req, res) {
    try {
      const { engine } = req.body;
      
      if (!engine) {
        return res.status(400).json({
          success: false,
          error: 'Engine is required'
        });
      }

      const state = stateService.updateStatistics(engine);
      
      res.json({
        success: true,
        data: state,
        message: 'Statistics updated'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Reset state
  resetState(req, res) {
    try {
      const state = stateService.resetState();
      
      res.json({
        success: true,
        data: state,
        message: 'State reset successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Export state
  exportState(req, res) {
    try {
      const state = stateService.exportState();
      
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename=translator-state.json');
      res.send(JSON.stringify(state, null, 2));
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Import state
  importState(req, res) {
    try {
      const newState = req.body;
      const state = stateService.importState(newState);
      
      res.json({
        success: true,
        data: state,
        message: 'State imported successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

export default new StateController();
