import { Request, Response } from 'express';
import { Controller } from '../decorators/controller.decorator';
import { Get, Post, Put, Delete } from '../decorators/route.decorator';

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
      description: 'A Node.js TypeScript backend with decorators',
      endpoints: [
        { path: '/', method: 'GET', description: 'API information' },
        { path: '/users', method: 'GET', description: 'Get all users' },
        { path: '/users/:id', method: 'GET', description: 'Get user by ID' },
        { path: '/users', method: 'POST', description: 'Create new user' },
        { path: '/users/:id', method: 'PUT', description: 'Update user' },
        { path: '/users/:id', method: 'DELETE', description: 'Delete user' }
      ]
    });
  }

  /**
   * Get all users (mock data)
   */
  @Get('/users')
  public getUsers(_req: Request, res: Response): void {
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
    ];
    
    res.json({
      success: true,
      data: users,
      count: users.length
    });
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