import 'reflect-metadata';

// Metadata key for storing route information
export const ROUTE_METADATA_KEY = Symbol('route');

// Route metadata interface
export interface RouteMetadata {
  path: string;
  method: string;
  handler: string;
}

// HTTP method decorators
export function Get(path: string = '/') {
  return function (target: any, propertyKey: string, _descriptor: PropertyDescriptor) {
    const existingRoutes = Reflect.getMetadata(ROUTE_METADATA_KEY, target.constructor) || [];
    existingRoutes.push({
      path,
      method: 'get',
      handler: propertyKey
    });
    Reflect.defineMetadata(ROUTE_METADATA_KEY, existingRoutes, target.constructor);
  };
}

export function Post(path: string = '/') {
  return function (target: any, propertyKey: string, _descriptor: PropertyDescriptor) {
    const existingRoutes = Reflect.getMetadata(ROUTE_METADATA_KEY, target.constructor) || [];
    existingRoutes.push({
      path,
      method: 'post',
      handler: propertyKey
    });
    Reflect.defineMetadata(ROUTE_METADATA_KEY, existingRoutes, target.constructor);
  };
}

export function Put(path: string = '/') {
  return function (target: any, propertyKey: string, _descriptor: PropertyDescriptor) {
    const existingRoutes = Reflect.getMetadata(ROUTE_METADATA_KEY, target.constructor) || [];
    existingRoutes.push({
      path,
      method: 'put',
      handler: propertyKey
    });
    Reflect.defineMetadata(ROUTE_METADATA_KEY, existingRoutes, target.constructor);
  };
}

export function Delete(path: string = '/') {
  return function (target: any, propertyKey: string, _descriptor: PropertyDescriptor) {
    const existingRoutes = Reflect.getMetadata(ROUTE_METADATA_KEY, target.constructor) || [];
    existingRoutes.push({
      path,
      method: 'delete',
      handler: propertyKey
    });
    Reflect.defineMetadata(ROUTE_METADATA_KEY, existingRoutes, target.constructor);
  };
}

export function Patch(path: string = '/') {
  return function (target: any, propertyKey: string, _descriptor: PropertyDescriptor) {
    const existingRoutes = Reflect.getMetadata(ROUTE_METADATA_KEY, target.constructor) || [];
    existingRoutes.push({
      path,
      method: 'patch',
      handler: propertyKey
    });
    Reflect.defineMetadata(ROUTE_METADATA_KEY, existingRoutes, target.constructor);
  };
} 