import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { z } from 'zod';
import { prisma } from '../prisma.js';
import { env } from '../env.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, env.UPLOAD_DIR),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: env.MAX_FILE_MB * 1024 * 1024 },
});

const allowedMimes = ['audio/mpeg', 'audio/wav', 'audio/ogg'];

router.post('/', upload.single('file'), async (req, res) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ error: 'file required' });
  }
  if (!allowedMimes.includes(file.mimetype)) {
    fs.unlinkSync(file.path);
    return res.status(400).json({ error: 'invalid mime' });
  }

  const bodySchema = z.object({
    title: z.string().default('untitled'),
    artist: z.string().default('unknown'),
  });
  const body = bodySchema.parse(req.body);

  const track = await prisma.track.create({
    data: {
      title: body.title,
      artist: body.artist,
      label: 'ezsoft',
      filename: file.filename,
      mime: file.mimetype,
      size: file.size,
    },
  });
  return res.status(201).json(track);
});

router.get('/', async (req, res) => {
  const q = (req.query.q as string) || undefined;
  const limit = parseInt((req.query.limit as string) || '20', 10);
  const offset = parseInt((req.query.offset as string) || '0', 10);
  const where = q
    ? {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { artist: { contains: q, mode: 'insensitive' } },
        ],
      }
    : undefined;
  const tracks = await prisma.track.findMany({
    where,
    orderBy: { uploadedAt: 'desc' },
    take: limit,
    skip: offset,
  });
  res.json(tracks);
});

router.get('/:id', async (req, res) => {
  const track = await prisma.track.findUnique({ where: { id: req.params.id } });
  if (!track) return res.sendStatus(404);
  res.json(track);
});

router.get('/:id/stream', async (req, res) => {
  const track = await prisma.track.findUnique({ where: { id: req.params.id } });
  if (!track) return res.sendStatus(404);
  const filePath = path.join(env.UPLOAD_DIR, track.filename);
  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;
  if (range) {
    const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
    const start = parseInt(startStr, 10);
    const end = endStr ? parseInt(endStr, 10) : fileSize - 1;
    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(filePath, { start, end });
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': track.mime,
    });
    stream.pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Length': fileSize,
      'Content-Type': track.mime,
    });
    fs.createReadStream(filePath).pipe(res);
  }
});

export default router;
