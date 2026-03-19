import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import notificationRouter from './routes/notification.routes.js';
import { env } from './config/env.js';

export function createApp(): express.Express {
  const app = express();

  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(express.json());

  const publicDir = path.resolve(process.cwd(), 'public');
  const hasFrontendBuild = fs.existsSync(path.join(publicDir, 'index.html'));

  if (hasFrontendBuild) {
    app.use(express.static(publicDir));
  }

  app.use(notificationRouter);

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  if (hasFrontendBuild) {
    app.use((req, res, next) => {
      if (req.method !== 'GET') {
        next();
        return;
      }

      res.sendFile(path.join(publicDir, 'index.html'));
    });
  } else {
    app.get('/', (_req, res) => {
      res.send('Backend is running');
    });
  }

  return app;
}
