import 'reflect-metadata';
import express from 'express';
import routes from './routes';
import logger from './utils/logger';

const app = express();
const PORT = process.env['PORT'] || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware (for future use)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Mount routes
app.use(routes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error('Unhandled error:', { error: err.message, stack: err.stack });
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env['NODE_ENV'] === 'development' ? err.message : 'Something went wrong'
  });
});

// Start server
app.listen(PORT, () => {
  logger.info('🚀 Server started successfully', { 
    port: PORT, 
    environment: process.env['NODE_ENV'] || 'development',
    timestamp: new Date().toISOString()
  });
  
  logger.info('📱 Health check endpoint', { 
    url: `http://localhost:${PORT}/health` 
  });
  
  logger.info('🌐 API endpoints available', { 
    baseUrl: `http://localhost:${PORT}` 
  });
});

export default app; 