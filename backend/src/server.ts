import { createServer } from 'http';
import { createApp } from './app.js';
import { createSocketServer } from './sockets/socket.server.js';
import { env } from './config/env.js';
import notificationWorker from './workers/notification.worker.js';

const app = createApp();
const server = createServer(app);

export const socket = createSocketServer(server);

const PORT = env.PORT || 3000;
notificationWorker.on('completed', (job, result) => {
  console.log('✅ Job completed:', job.id, result);
  socket.emit('notification', {
    message: result?.message ?? 'Notification processed successfully',
    jobId: job.id,
  });
});

notificationWorker.on('failed', (job: any, err: any) => {
  console.error('❌ Job failed:', job.id, err);
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});