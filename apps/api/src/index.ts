import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { env } from './env.js';
import tracksRouter from './routes/tracks.js';
import fs from 'fs';

const app = express();
const logger = pino();
app.use(pinoHttp({ logger }));
app.use(helmet());
app.use(
  cors({
    origin: env.WEB_URL,
    credentials: true,
  })
);
app.use(express.json());

if (!fs.existsSync(env.UPLOAD_DIR)) {
  fs.mkdirSync(env.UPLOAD_DIR, { recursive: true });
}

app.use('/api/tracks', tracksRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(env.PORT, () => {
  logger.info(`API running on port ${env.PORT}`);
});
