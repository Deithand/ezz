# ezsoft

Minimal hacker-style music platform where users upload and stream tracks. Monorepo managed by pnpm workspaces.

## Workspaces
- `apps/api` – Express + Prisma API.
- `apps/web` – React SPA with Tailwind.
- `packages/ui` – shared types.

## Getting started
```sh
pnpm install
pnpm dev
```
`pnpm dev` runs API and Web together.

### Environment variables
Copy `.env.example` to `.env` and adjust:
```
DATABASE_URL=postgresql://user:pass@localhost:5432/ezsoft
PORT=4000
WEB_URL=http://localhost:5173
UPLOAD_DIR=./uploads
MAX_FILE_MB=20
```

## Scripts
- `pnpm dev` – start API and Web in watch mode.
- `pnpm build` – build both apps.
- `pnpm test` – run API tests.
- `pnpm lint` – run ESLint.

## API quick reference
- `POST /api/tracks` – upload track (multipart field `file`).
- `GET /api/tracks` – list tracks, search via `?q=`.
- `GET /api/tracks/:id` – track metadata.
- `GET /api/tracks/:id/stream` – audio stream with Range support.

The label is always `ezsoft` and cannot be changed.

## Architecture
```
apps/
  api/  <-- Express API
  web/  <-- React SPA
packages/
  ui/   <-- shared types
```

## License
[MIT](LICENSE)
