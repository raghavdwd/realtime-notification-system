import { useCallback, useState } from "react";
import toast from "react-hot-toast";

export type NotificationItem = {
  id: string;
  message: string;
  jobId?: string;
  createdAt: number;
};

type IncomingNotification = {
  message?: string;
  jobId?: string;
};

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const requestNotificationPermission = useCallback(async () => {
    if (!("Notification" in window)) {
      toast.error("This browser does not support notifications.");
      return "denied" as const;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      toast.success("Browser notifications enabled.");
    } else if (permission === "denied") {
      toast.error("Browser notifications denied.");
    }

    return permission;
  }, []);

  const addNotification = useCallback((incoming: IncomingNotification) => {
    const notification: NotificationItem = {
      id: crypto.randomUUID(),
      message: incoming.message ?? "You have a new notification",
      jobId: incoming.jobId,
      createdAt: Date.now(),
    };

    setNotifications(prev => [notification, ...prev].slice(0, 10));
    toast.success(notification.message);

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("New notification", {
        body: notification.message,
      });
    }
  }, []);

  const clearNotifications = useCallback(() => setNotifications([]), []);

  return {
    notifications,
    addNotification,
    clearNotifications,
    requestNotificationPermission,
  };
};
