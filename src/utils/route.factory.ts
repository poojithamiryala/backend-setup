import { Router } from 'express';
import { ROUTE_METADATA_KEY, RouteMetadata } from '../decorators/route.decorator';
import { CONTROLLER_METADATA_KEY, ControllerMetadata } from '../decorators/controller.decorator';

export class RouteFactory {
  /**
   * Creates routes from a controller class
   */
  static createRoutes(ControllerClass: any): Router {
    const router = Router();
    
    // Get controller metadata
    const controllerMetadata: ControllerMetadata = Reflect.getMetadata(CONTROLLER_METADATA_KEY, ControllerClass);
    const basePath = controllerMetadata?.basePath || '';
    
    // Get route metadata
    const routes: RouteMetadata[] = Reflect.getMetadata(ROUTE_METADATA_KEY, ControllerClass) || [];
    
    // Create controller instance
    const controllerInstance = new ControllerClass();
    
    // Register each route
    routes.forEach(route => {
      // Handle path concatenation properly
      let fullPath: string;
      if (basePath === '' || basePath === '/') {
        fullPath = route.path;
      } else if (route.path === '/' || route.path === '') {
        fullPath = basePath;
      } else {
        fullPath = basePath + route.path;
      }
      
      const handler = controllerInstance[route.handler].bind(controllerInstance);
      
      // Register the route with Express
      (router as any)[route.method](fullPath, handler);
      
      console.log(`🚀 Registered ${route.method.toUpperCase()} ${fullPath} -> ${ControllerClass.name}.${route.handler}`);
    });
    
    return router;
  }
  
  /**
   * Creates routes from multiple controller classes
   */
  static createRoutesFromControllers(controllers: any[]): Router {
    const router = Router();
    
    controllers.forEach(ControllerClass => {
      const controllerRoutes = this.createRoutes(ControllerClass);
      router.use(controllerRoutes);
    });
    
    return router;
  }
} 