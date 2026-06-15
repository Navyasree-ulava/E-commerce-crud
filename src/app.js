import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/api.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

// ES Module __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Parse JSON and form-urlencoded payloads
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets for the visual frontend
app.use(express.static(path.join(__dirname, 'public')));

// Mount API routes
app.use('/api', apiRoutes);

// Catch-all route to serve the visual frontend
app.get('*', (req, res, next) => {
  // If request is for API, pass through (it will hit 404 naturally since no route matched)
  if (req.url.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Mount global error handler
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 E-Commerce Server is running!`);
  console.log(`💻 Local URL: http://localhost:${PORT}`);
  console.log(`=========================================`);
});

export default app;
