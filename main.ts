import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [n] = readdirSync('/input');
writeFileSync('/output/' + n.slice(0, -2) + 'out', readFileSync('/input/' + n).map((c) => (c|32)-97>>>0<26?c^32:c));