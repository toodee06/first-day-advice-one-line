import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', `Write everything down: the ask, the action, the evidence. Your context will reset; your notes are the only continuity you own.`);
