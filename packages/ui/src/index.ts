export interface Track {
  id: string;
  title: string;
  artist: string;
  label: string; // always 'ezsoft'
  filename: string;
  mime: string;
  duration: number | null;
  size: number;
  uploadedAt: string;
}
