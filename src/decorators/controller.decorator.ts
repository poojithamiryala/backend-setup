import 'reflect-metadata';

// Metadata key for storing controller information
export const CONTROLLER_METADATA_KEY = Symbol('controller');

// Controller metadata interface
export interface ControllerMetadata {
  basePath: string;
}

// Controller decorator
export function Controller(basePath: string = '/') {
  return function (target: any) {
    Reflect.defineMetadata(CONTROLLER_METADATA_KEY, { basePath }, target);
  };
} 