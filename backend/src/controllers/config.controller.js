import configService from '../services/config.service.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs'

class ConfigController {

  constructor() {
    this.uploadFile = this.uploadFile.bind(this);
  }

  // Get configuration summary
  getConfig(req, res) {
    try {
      const config = configService.getMergedConfig();

      // Don't expose sensitive data
      const safeConfig = {
        ...config,
        groqApiKey: config.groqApiKey ? '***configured***' : null
      };

      res.json({
        success: true,
        data: safeConfig
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get configuration status (for debugging)
  getStatus(req, res) {
    try {
      const summary = configService.getSummary();
      const validation = configService.validate();

      res.json({
        success: true,
        data: {
          summary,
          validation
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get specific configuration value
  getValue(req, res) {
    try {
      const { key } = req.params;
      const value = configService.get(key);

      // Don't expose sensitive keys
      const sensitiveKeys = ['groqApiToken', 'groqApiKey', 'apiToken', 'apiKey'];
      const isSensitive = sensitiveKeys.some(k => key.toLowerCase().includes(k.toLowerCase()));

      if (isSensitive && value) {
        return res.json({
          success: true,
          data: {
            key,
            value: '***configured***',
            configured: true
          }
        });
      }

      res.json({
        success: true,
        data: {
          key,
          value,
          configured: !!value
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Invalidate config cache
  invalidateCache(req, res) {
    try {
      configService.invalidateCache();

      res.json({
        success: true,
        message: 'Configuration cache invalidated'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  listFiles(req, res) {

    fs.readdir('data/input/', (err, files) => {
      if (err) {
        console.error('Unable to scan directory:', err);
        return res.status(500).send('Unable to scan directory');
      }

      // files is an array of filenames

      let filteredFiles = files.filter((f)=>{
        if(f!='.gitkeep'){
          return f
        }
      })

      console.log('Files in directory:', filteredFiles);
      res.json({ filesList: filteredFiles });
    });

  }

  uploadFile(req, res) {

    const upload = multer({ storage: this.storage() }).single('file')
    // Access the uploaded file details via req.file

    upload(req, res, function (err) {

      if (err) {
        return res.status(500).send(err.message);
      }

      if (!req.file) {
        return res.send('No file uploaded.');
      }

      res.send('File uploaded successfully: ' + req.file.filename);

    });
  }

  storage() {
    return multer.diskStorage({
      destination: function (req, file, cb) {
        cb(null, 'data/input/');
      },
      filename: function (req, file, cb) {

        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));

      }
    });



  }

}

export default new ConfigController();
