import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [fileName] = readdirSync('/input');
const outputFileName = fileName.slice(0, -2) + 'out';
const inputData = readFileSync('/input/' + fileName);
const outputData = inputData.map((byte) => {
  const isLowercaseLetter = byte >= 97 && byte <= 122;
  const isUppercaseLetter = byte >= 65 && byte <= 90;
  if (isLowercaseLetter || isUppercaseLetter) {
    return byte ^ 32;
  }
  return byte;
});
writeFileSync('/output/' + outputFileName, outputData);
