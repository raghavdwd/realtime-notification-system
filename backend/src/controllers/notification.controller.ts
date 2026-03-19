import type { Request, Response } from 'express';
import { addJobs } from '../services/notification-queue.js';

type NotificationPayload = {
  userId?: string;
  message?: string;
  [key: string]: unknown;
};

export const handleSpreadNotification = async (req: Request, res: Response) => {
    const notificationData = req.body as NotificationPayload;

    try {
        const result = await addJobs({
            jobName: 'spreadNotification',
            jobValue: notificationData
        });
        res.status(200).json({ message: 'Notification added to queue', jobId: result.id }); 
    } catch (error) {
        res.status(500).json({ message: 'Error adding notification to queue' });
    }
}