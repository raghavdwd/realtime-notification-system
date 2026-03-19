import { Router } from 'express';
import { handleSpreadNotification } from '../controllers/notification.controller.js';

const notificationRouter: ReturnType<typeof Router> = Router();

notificationRouter.post('/notifications', handleSpreadNotification);

export default notificationRouter;
