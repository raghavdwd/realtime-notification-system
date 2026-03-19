import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

const requiredEnv = ['QUEUE_NAME', 'REDIS_HOST', 'REDIS_PORT'] as const;

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing env variable: ${key} is required but not defined.`);
  }
}

export const env = {
  QUEUE_NAME: process.env.QUEUE_NAME!,
  PORT: Number(process.env.PORT ?? 3000),
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
  MONGODB_URI: process.env.MONGODB_URI ?? '',
  REDIS_HOST: process.env.REDIS_HOST!,
  REDIS_PORT: Number(process.env.REDIS_PORT!),
};
