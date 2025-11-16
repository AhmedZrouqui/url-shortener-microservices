import * as dotenv from 'dotenv';

dotenv.config();

export const SERVICE_URLS = {
  auth: process.env.AUTH_SERVICE_URL || 'http://localhost:9001',
  url: process.env.URL_SERVICE_URL || 'http://localhost:9002',
  analytics: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:9003',
} as const;

export const TIMEOUT_MS = 5000;