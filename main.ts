import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [f] = readdirSync('/input');
writeFileSync('/output/' + f.slice(0, -2) + 'out', readFileSync('/input/' + f).map((b) => (b|32)-97>>>0<26?b^32:b));