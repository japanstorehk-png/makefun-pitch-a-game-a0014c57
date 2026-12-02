import { mkdir, writeFile } from 'node:fs/promises';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

await mkdir(outputDir, { recursive: true });

await writeFile(outputDir + '/entry.txt', 'Pitch: "Echoes of the Forgotten" - Uncover ancient secrets through exploration and puzzles.', { encoding: 'utf-8' });