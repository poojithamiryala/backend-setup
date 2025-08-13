import { Request, Response } from 'express';
import { Controller } from '../decorators/controller.decorator';
import { Get } from '../decorators/route.decorator';

@Controller()
export class IndexController {
  /**
   * Welcome message endpoint
   */
  @Get('/')
  public getWelcomeMessage(_req: Request, res: Response): void {
    res.json({ 
      message: 'Welcome to the Node.js TypeScript Backend!',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Health check endpoint
   */
  @Get('/health')
  public getHealthStatus(_req: Request, res: Response): void {
    res.json({ 
      status: 'OK', 
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env['NODE_ENV'] || 'development'
    });
  }
} 