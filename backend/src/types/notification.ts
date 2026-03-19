export type NotificationPayload = {
  userId?: string;
  message?: string;
  read?: boolean;
  [key: string]: unknown;
};

export type JobData = {
  jobName: string;
  jobValue: NotificationPayload;
};
