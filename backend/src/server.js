import express from 'express';
import multer from 'multer';
import cors from 'cors';
import dotenv from 'dotenv';
import translationRoutes from './routes/translation.routes.js';
import textRoutes from './routes/text.routes.js';
import stateRoutes from './routes/state.routes.js';
import configRoutes from './routes/config.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/translations', translationRoutes);
app.use('/api/texts', textRoutes);
app.use('/api/state', stateRoutes);
app.use('/api/config', configRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Translation API is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;
