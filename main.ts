import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [n] = readdirSync('/input');
writeFileSync('/output/' + n.slice(0, -2) + 'out', readFileSync('/input/' + n).map((x) => (x|32)-97>>>0<26?x^32:x));