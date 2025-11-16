import type { Express } from 'express';
import { authRoutes } from './auth.routes.ts';
import { healthRoutes } from './health.routes.ts';

export const v1Routes = (app: Express) => {
    authRoutes(app);
    healthRoutes(app);
};
