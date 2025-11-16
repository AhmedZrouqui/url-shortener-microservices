import express from 'express';
import { SECRETS } from '#config/secrets.ts';
import { v1Routes } from '#routes/v1/index.ts';

const start = async (): Promise<void> => {
  const app = express();
  
  app.use(express.json());
  
  app.use('/api/v1', v1Routes);

  const port = SECRETS.PORT;
  
  try {
    await new Promise<void>((resolve, reject) => {
      const server = app.listen(port, () => {
        console.log(`GATEWAY - Server running on port ${port}`);
        resolve();
      });
      
      server.on('error', reject);
    });
  } catch (error) {
    console.error(error);
    throw error;
  }

  process.on('SIGTERM', () => {
    throw new Error('SIGTERM received');
  });

  process.on('SIGINT', () => {
    throw new Error('SIGINT received');
  });
};

void start().catch((error: unknown) => {
  console.error('Fatal error:', error);
  throw error;
});