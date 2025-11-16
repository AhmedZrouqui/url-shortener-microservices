import * as dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce
    .number()
    .int()
    .positive()
    .default(9001),
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
}).readonly();

export const SECRETS = envSchema.parse(process.env);