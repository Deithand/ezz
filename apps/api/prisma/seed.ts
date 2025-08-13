import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.track.createMany({
    data: [
      {
        title: 'hello world',
        artist: 'anon',
        label: 'ezsoft',
        filename: 'mock1.mp3',
        mime: 'audio/mpeg',
        size: 0,
      },
      {
        title: 'second track',
        artist: 'anon',
        label: 'ezsoft',
        filename: 'mock2.mp3',
        mime: 'audio/mpeg',
        size: 0,
      },
    ],
    skipDuplicates: true,
  });
}

main().finally(async () => {
  await prisma.$disconnect();
});
