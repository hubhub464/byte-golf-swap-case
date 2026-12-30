import fs from 'fs';
const [j] = fs.readdirSync('/input');
fs.writeFileSync(`/output/${j.slice(0, -2)}out`, fs.readFileSync('/input/' + j).map(n => (n|32)-97>>>0<26?n^32:n));
