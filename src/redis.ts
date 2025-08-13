import { createClient, RedisClientType } from 'redis';

class RedisSingleton {
  private static instance: RedisSingleton;
  private client: RedisClientType;
  private isConnected: boolean = false;

  private constructor() {
    this.client = createClient({
      url: 'redis://localhost:6379', // Or your Redis server URL
      // password: process.env.REDIS_PASSWORD, // Use environment variables for sensitive data
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers(): void {
    this.client.on('error', (err: Error) => {
      console.error('Redis Client Error:', err);
      this.isConnected = false;
    });

    this.client.on('connect', () => {
      console.log('Redis Client: Connecting...');
    });

    this.client.on('ready', () => {
      console.log('Redis Client: Ready');
      this.isConnected = true;
    });

    this.client.on('end', () => {
      console.log('Redis Client: Connection ended');
      this.isConnected = false;
    });

    this.client.on('reconnecting', () => {
      console.log('Redis Client: Reconnecting...');
    });
  }

  public static getInstance(): RedisSingleton {
    if (!RedisSingleton.instance) {
      RedisSingleton.instance = new RedisSingleton();
    }
    return RedisSingleton.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected) {
      console.log('Redis: Already connected');
      return;
    }

    try {
      await this.client.connect();
      console.log('✅ Successfully connected to Redis');
      this.isConnected = true;
    } catch (error) {
      console.error('❌ Failed to connect to Redis:', error);
      this.isConnected = false;
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    if (!this.isConnected) {
      console.log('Redis: Already disconnected');
      return;
    }

    try {
      await this.client.disconnect();
      console.log('Redis: Disconnected');
      this.isConnected = false;
    } catch (error) {
      console.error('Redis: Error disconnecting:', error);
    }
  }

  public getClient(): RedisClientType {
    return this.client;
  }

  public isClientConnected(): boolean {
    return this.isConnected;
  }

  // Convenience methods for common operations
  public async set(key: string, value: string, ttl?: number): Promise<void> {
    if (!this.isConnected) {
      throw new Error('Redis client not connected');
    }
    
    if (ttl) {
      await this.client.setEx(key, ttl, value);
    } else {
      await this.client.set(key, value);
    }
  }

  public async get(key: string): Promise<string | null> {
    if (!this.isConnected) {
      throw new Error('Redis client not connected');
    }
    
    return await this.client.get(key);
  }

  public async del(key: string): Promise<number> {
    if (!this.isConnected) {
      throw new Error('Redis client not connected');
    }
    
    return await this.client.del(key);
  }

  public async exists(key: string): Promise<number> {
    if (!this.isConnected) {
      throw new Error('Redis client not connected');
    }
    
    return await this.client.exists(key);
  }

  public async incr(key: string): Promise<number> {
    if (!this.isConnected) {
      throw new Error('Redis client not connected');
    }
    
    return await this.client.incr(key);
  }

  public async incrBy(key: string, increment: number): Promise<number> {
    if (!this.isConnected) {
      throw new Error('Redis client not connected');
    }
    
    return await this.client.incrBy(key, increment);
  }

}

// Initialize and export the singleton instance
const redisInstance = RedisSingleton.getInstance();

// Auto-connect when the module is imported
redisInstance.connect().catch(console.error);

// Graceful shutdown handling
process.on('SIGINT', async () => {
  console.log('\n🔄 Shutting down Redis connection...');
  await redisInstance.disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🔄 Shutting down Redis connection...');
  await redisInstance.disconnect();
  process.exit(0);
});

export default redisInstance;