import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [p] = readdirSync('/input');
writeFileSync('/output/' + p.slice(0, -2) + 'out', readFileSync('/input/' + p).map((q) => (q|32)-97>>>0<26?q^32:q));