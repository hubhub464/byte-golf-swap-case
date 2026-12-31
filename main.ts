import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [j] = readdirSync('/input');
writeFileSync('/output/' + j.slice(0, -2) + 'out', readFileSync('/input/' + j).map(n => (n | 32) - 97 >>> 0 < 26 ? n ^ 32 : n));
