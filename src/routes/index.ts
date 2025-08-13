import { Router } from 'express';
import { RouteFactory } from '../utils/route.factory';
import { IndexController } from '../controllers/index.controller';
import { ApiController } from '../controllers/api.controller';
import { UrlController } from '../controllers/url.controller';

const router = Router();

// Register controllers using decorators
const controllers = [
    IndexController, 
    ApiController,  
    UrlController
];
const autoRoutes = RouteFactory.createRoutesFromControllers(controllers);

// Mount auto-generated routes
router.use(autoRoutes);

export default router; 