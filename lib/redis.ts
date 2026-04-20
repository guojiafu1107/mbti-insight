import { Redis } from '@upstash/redis';

// 检查环境变量是否存在
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

// 创建 Redis 客户端
export const redis = redisUrl && redisToken 
  ? new Redis({
      url: redisUrl,
      token: redisToken,
    })
  : null;

// 检查 Redis 连接状态
export function isRedisConnected(): boolean {
  return redis !== null;
}

// 存储测试结果（带7天过期时间）
export async function saveTestResult(id: string, data: {
  type: string;
  answers: number[];
  timestamp: number;
}): Promise<boolean> {
  if (!redis) {
    console.error('Redis not configured');
    return false;
  }
  
  try {
    // 604800 秒 = 7天
    await redis.setex(id, 604800, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Failed to save to Redis:', error);
    return false;
  }
}

// 获取测试结果
export async function getTestResult(id: string): Promise<{
  type: string;
  answers: number[];
  timestamp: number;
} | null> {
  if (!redis) {
    console.error('Redis not configured');
    return null;
  }
  
  try {
    const data = await redis.get<string>(id);
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to get from Redis:', error);
    return null;
  }
}
