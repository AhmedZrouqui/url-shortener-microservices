import type { Express } from 'express';
import { serviceRequest } from '#utils/helpers.ts';
import { SERVICE_URLS } from '#config/constants.ts';

export const authRoutes = (app: Express) => {
    app.get('/auth/health', (_req, res) => {
        res.json({ status: 'ok' });
    });

    app.post('/auth/register', async (_req, res) => {
        const { ok, data, error, status } = await serviceRequest(`${SERVICE_URLS.auth}/api/v1/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(_req.body),
        });

        if (!ok) {
            return res.status(status).json({ error });
        }

        res.json({ status: 'ok', data });
    });
}

    