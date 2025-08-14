import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables before other imports that rely on them
dotenv.config();

import { PORT } from './shared/config.js';
import { authRouter } from './routes/auth.js';
import { swapRouter } from './routes/swap.js';
import { liquidityRouter } from './routes/liquidity.js';
import { poolsRouter } from './routes/pools.js';

const app = express();

// CORS defaults are permissive for a demo; lock down origin(s) in production
app.use(cors());
app.use(express.json());

// Simple health endpoint used by smoke tests and infra probes
app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/auth', authRouter);
app.use('/swap', swapRouter);
app.use('/liquidity', liquidityRouter);
app.use('/pools', poolsRouter);

// Centralized error handler to keep responses consistent
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  // Intentionally vague message for safety; logs carry detail during development
  console.error('Unhandled error', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


