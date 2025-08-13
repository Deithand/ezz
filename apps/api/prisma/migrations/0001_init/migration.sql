CREATE TABLE "Track" (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "artist" TEXT NOT NULL,
  "label" TEXT NOT NULL DEFAULT 'ezsoft',
  "filename" TEXT NOT NULL,
  "mime" TEXT NOT NULL,
  "duration" INTEGER,
  "size" INTEGER NOT NULL,
  "uploadedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT track_label_check CHECK (label = 'ezsoft')
);

CREATE INDEX "Track_title_artist_idx" ON "Track"("title", "artist");
