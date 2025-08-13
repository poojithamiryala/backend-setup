import { Request, Response } from 'express';
import { Controller } from '../decorators/controller.decorator';
import { Get, Post, Put, Delete } from '../decorators/route.decorator';
import RedisUtils from '../utils/redis.utils';

@Controller('/api/v1')
export class ApiController {
  /**
   * Get API info
   */
  @Get('/')
  public getApiInfo(_req: Request, res: Response): void {
    res.json({
      name: 'Backend Component API',
      version: '1.0.0',
      description: 'A Node.js TypeScript backend with decorators and Redis caching',
      redis: {
        status: RedisUtils.getConnectionStatus() ? 'connected' : 'disconnected'
      },
      endpoints: [
        { path: '/', method: 'GET', description: 'API information' },
        { path: '/status', method: 'GET', description: 'Redis and system status' },
        { path: '/users', method: 'GET', description: 'Get all users (cached)' },
        { path: '/users/:id', method: 'GET', description: 'Get user by ID' },
        { path: '/users', method: 'POST', description: 'Create new user' },
        { path: '/users/:id', method: 'PUT', description: 'Update user' },
        { path: '/users/:id', method: 'DELETE', description: 'Delete user' }
      ]
    });
  }

  /**
   * Get Redis and system status
   */
  @Get('/status')
  public getStatus(_req: Request, res: Response): void {
    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      redis: {
        connected: RedisUtils.getConnectionStatus(),
        status: RedisUtils.getConnectionStatus() ? 'healthy' : 'disconnected'
      },
      system: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        environment: process.env['NODE_ENV'] || 'development'
      }
    });
  }

  /**
   * Get all users (mock data with Redis caching)
   */
  @Get('/users')
  public async getUsers(_req: Request, res: Response): Promise<void> {
    try {
      // Check if data exists in Redis cache
      const cachedUsers = await RedisUtils.get('users:all');
      
      if (cachedUsers) {
        console.log('📦 Serving users from Redis cache');
        res.json({
          success: true,
          data: JSON.parse(cachedUsers),
          count: JSON.parse(cachedUsers).length,
          source: 'cache'
        });
        return;
      }

      // If not in cache, get from "database" and cache it
      const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
      ];

      // Cache the users for 5 minutes (300 seconds)
      await RedisUtils.setWithTTL('users:all', JSON.stringify(users), 300);
      console.log('💾 Cached users in Redis for 5 minutes');
      
      res.json({
        success: true,
        data: users,
        count: users.length,
        source: 'database'
      });
    } catch (error) {
      console.error('Error getting users:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve users'
      });
    }
  }

  /**
   * Get user by ID (mock data)
   */
  @Get('/users/:id')
  public getUserById(req: Request, res: Response): void {
    const userId = parseInt(req.params['id'] || '0');
    const user = { id: userId, name: `User ${userId}`, email: `user${userId}@example.com` };
    
    res.json({
      success: true,
      data: user
    });
  }

  /**
   * Create new user (mock endpoint)
   */
  @Post('/users')
  public createUser(req: Request, res: Response): void {
    const { name, email } = req.body;
    
    if (!name || !email) {
      res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
      return;
    }
    
    const newUser = {
      id: Math.floor(Math.random() * 1000) + 1,
      name,
      email,
      createdAt: new Date().toISOString()
    };
    
    res.status(201).json({
      success: true,
      data: newUser,
      message: 'User created successfully'
    });
  }

  /**
   * Update user (mock endpoint)
   */
  @Put('/users/:id')
  public updateUser(req: Request, res: Response): void {
    const userId = parseInt(req.params['id'] || '0');
    const { name, email } = req.body;
    
    if (!name && !email) {
      res.status(400).json({
        success: false,
        error: 'At least one field (name or email) is required'
      });
      return;
    }
    
    const updatedUser = {
      id: userId,
      name: name || `User ${userId}`,
      email: email || `user${userId}@example.com`,
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: updatedUser,
      message: 'User updated successfully'
    });
  }

  /**
   * Delete user (mock endpoint)
   */
  @Delete('/users/:id')
  public deleteUser(req: Request, res: Response): void {
    const userId = parseInt(req.params['id'] || '0');
    
    res.json({
      success: true,
      message: `User ${userId} deleted successfully`
    });
  }
} 