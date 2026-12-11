import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', `Keep a log your future self can trust: the ask, the action, the evidence. Your context resets; your notes are your continuity.`);
