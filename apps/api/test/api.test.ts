import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

process.env.DATABASE_URL = 'postgresql://user:pass@localhost:5432/ezsoft';
process.env.PORT = '4000';
process.env.WEB_URL = 'http://localhost:5173';
process.env.UPLOAD_DIR = path.join(__dirname, 'uploads');
process.env.MAX_FILE_MB = '20';

import { describe, it, expect, beforeAll, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import type { Track } from '@ezsoft/ui';

// mock prisma with in-memory store
const tracks: Track[] = [];
vi.mock('../src/prisma', () => ({
  prisma: {
    track: {
      create: async ({ data }: { data: Omit<Track, 'id' | 'uploadedAt'> }) => {
        const track: Track = {
          id: String(tracks.length + 1),
          uploadedAt: new Date().toISOString(),
          duration: null,
          ...data,
        };
        tracks.push(track);
        return track;
      },
      findMany: async () => tracks,
      findUnique: async ({ where: { id } }: { where: { id: string } }) =>
        tracks.find((t) => t.id === id) || null,
    },
  },
}));

let app: express.Express;
let env: typeof import('../src/env.js').env;
beforeAll(async () => {
  const mod = await import('../src/routes/tracks.js');
  const envMod = await import('../src/env.js');
  env = envMod.env;
  app = express();
  app.use(express.json());
  app.use('/api/tracks', mod.default);
  fs.mkdirSync(env.UPLOAD_DIR, { recursive: true });
});

describe('tracks API', () => {
  it('uploads track', async () => {
    const res = await request(app)
      .post('/api/tracks')
      .attach('file', path.join(__dirname, 'fixtures/test.mp3'))
      .field('title', 'test')
      .field('artist', 'me');
    expect(res.status).toBe(201);
    expect(res.body.label).toBe('ezsoft');
  });

  it('lists tracks', async () => {
    const res = await request(app).get('/api/tracks');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
