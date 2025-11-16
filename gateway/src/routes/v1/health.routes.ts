import { asyncHandler } from "#middleware/index.ts";
import { serviceRequest } from "#utils/helpers.ts";
import { SERVICE_URLS } from "#config/constants.ts";
import { type Express } from 'express';

export const healthRoutes = (app: Express) => {
  app.get('/health', asyncHandler(async (_req, res) => {
    const services = await Promise.allSettled([
      serviceRequest(`${SERVICE_URLS.auth}/health`),
      serviceRequest(`${SERVICE_URLS.url}/health`),
      serviceRequest(`${SERVICE_URLS.analytics}/health`),
    ]);

    const [authHealth, urlHealth, analyticsHealth] = services;

    const healthStatus = {
      gateway: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        auth: authHealth.status === 'fulfilled' && authHealth.value.ok ? 'ok' : 'down',
        url: urlHealth.status === 'fulfilled' && urlHealth.value.ok ? 'ok' : 'down',
        analytics: analyticsHealth.status === 'fulfilled' && analyticsHealth.value.ok ? 'ok' : 'down',
      },
    };

    const allServicesHealthy = Object.values(healthStatus.services).every(
      (status) => status === 'ok'
    );

    res.status(allServicesHealthy ? 200 : 503).json(healthStatus);
  }));
};
