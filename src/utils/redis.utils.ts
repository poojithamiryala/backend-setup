import redisInstance from '../redis';

/**
 * Redis utility functions for common operations
 */
export class RedisUtils {
  /**
   * Set a key-value pair in Redis
   */
  static async set(key: string, value: string, ttl?: number): Promise<void> {
    try {
      await redisInstance.set(key, value, ttl);
      console.log(`✅ Redis: Set key '${key}' successfully`);
    } catch (error) {
      console.error(`❌ Redis: Failed to set key '${key}':`, error);
      throw error;
    }
  }

  static async incr(key: string): Promise<number> {
    try {
      const result = await redisInstance.incr(key);
      console.log(`✅ Redis: Incremented key '${key}' successfully`);
      return result;
    } catch (error) {
      console.error(`❌ Redis: Failed to increment key '${key}':`, error);
      throw error;
    }
  }

  static async incrBy(key: string, increment: number): Promise<number> {
    try {
      const result = await redisInstance.incrBy(key, increment);
      console.log(`✅ Redis: Incremented key '${key}' by ${increment} successfully`);
      return result;
    } catch (error) {
      console.error(`❌ Redis: Failed to increment key '${key}' by ${increment}:`, error);
      throw error;
    }
  }


  /**
   * Get a value by key from Redis
   */
  static async get(key: string): Promise<string | null> {
    try {
      const value = await redisInstance.get(key);
      if (value) {
        console.log(`✅ Redis: Retrieved key '${key}' successfully`);
      } else {
        console.log(`ℹ️ Redis: Key '${key}' not found`);
      }
      return value;
    } catch (error) {
      console.error(`❌ Redis: Failed to get key '${key}':`, error);
      throw error;
    }
  }

  /**
   * Delete a key from Redis
   */
  static async delete(key: string): Promise<boolean> {
    try {
      const result = await redisInstance.del(key);
      if (result > 0) {
        console.log(`✅ Redis: Deleted key '${key}' successfully`);
        return true;
      } else {
        console.log(`ℹ️ Redis: Key '${key}' not found for deletion`);
        return false;
      }
    } catch (error) {
      console.error(`❌ Redis: Failed to delete key '${key}':`, error);
      throw error;
    }
  }

  /**
   * Check if a key exists in Redis
   */
  static async exists(key: string): Promise<boolean> {
    try {
      const result = await redisInstance.exists(key);
      const exists = result > 0;
      console.log(`ℹ️ Redis: Key '${key}' ${exists ? 'exists' : 'does not exist'}`);
      return exists;
    } catch (error) {
      console.error(`❌ Redis: Failed to check existence of key '${key}':`, error);
      throw error;
    }
  }

  /**
   * Set a key with expiration (TTL in seconds)
   */
  static async setWithTTL(key: string, value: string, ttlSeconds: number): Promise<void> {
    try {
      await redisInstance.set(key, value, ttlSeconds);
      console.log(`✅ Redis: Set key '${key}' with TTL ${ttlSeconds}s successfully`);
    } catch (error) {
      console.error(`❌ Redis: Failed to set key '${key}' with TTL:`, error);
      throw error;
    }
  }

  /**
   * Get Redis connection status
   */
  static getConnectionStatus(): boolean {
    return redisInstance.isClientConnected();
  }

  /**
   * Get the raw Redis client for advanced operations
   */
  static getClient() {
    return redisInstance.getClient();
  }
}

export default RedisUtils; 