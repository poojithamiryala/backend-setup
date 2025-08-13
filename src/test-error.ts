import logger from './utils/logger';

// Test error logging
console.log('🧪 Testing Error Logging...');

try {
  // Simulate an error
  throw new Error('This is a test error');
} catch (error) {
  if (error instanceof Error) {
    logger.error('Caught error:', { 
      message: error.message, 
      stack: error.stack,
      timestamp: new Date().toISOString()
    });
  }
}

// Test different error scenarios
logger.error('Database connection failed', { 
  host: 'localhost', 
  port: 6379,
  timestamp: new Date().toISOString()
});

logger.error('Invalid URL format', { 
  url: 'not-a-valid-url',
  timestamp: new Date().toISOString()
});

console.log('✅ Error logging test completed!');
console.log('📁 Check logs/error-*.log for error logs'); 