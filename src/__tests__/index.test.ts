import 'reflect-metadata';
import request from 'supertest';
import express from 'express';
import { RouteFactory } from '../utils/route.factory';
import { IndexController } from '../controllers/index.controller';
import { ApiController } from '../controllers/api.controller';

// Create a test app instance
const createTestApp = () => {
  const app = express();
  
  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Mount routes using decorators
  const controllers = [IndexController, ApiController];
  const autoRoutes = RouteFactory.createRoutesFromControllers(controllers);
  app.use(autoRoutes);

  return app;
};

describe('Express Server', () => {
  let app: express.Application;

  beforeEach(() => {
    app = createTestApp();
  });

  it('should respond to GET /', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Welcome to the Node.js TypeScript Backend!');
    expect(response.body).toHaveProperty('version');
    expect(response.body).toHaveProperty('timestamp');
  });

  it('should respond to GET /health', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('OK');
    expect(response.body).toHaveProperty('timestamp');
    expect(response.body).toHaveProperty('uptime');
    expect(response.body).toHaveProperty('environment');
  });
}); 