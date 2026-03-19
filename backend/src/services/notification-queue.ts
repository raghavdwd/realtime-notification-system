import { Queue } from 'bullmq';
import { env } from '../config/env.js';
import type { JobData } from '../types/notification.js';

const notificationQueue = new Queue(env.QUEUE_NAME, {
  connection: {
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
  },
});

export async function addJobs(jobData: JobData) {
  return notificationQueue.add(jobData.jobName, jobData.jobValue, {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
    delay: 5000,
  });
}

export default notificationQueue;
