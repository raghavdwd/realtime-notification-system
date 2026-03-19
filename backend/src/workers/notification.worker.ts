import { Worker } from 'bullmq';
import { env } from '../config/env.js';

const notificationWorker = new Worker(
  env.QUEUE_NAME,
  async job => {
    console.log('🚀 Worker started...');
    console.log(job.name, job.data);
    return job.data;
  },
  {
    connection: {
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
    },
  },
);

export default notificationWorker;
