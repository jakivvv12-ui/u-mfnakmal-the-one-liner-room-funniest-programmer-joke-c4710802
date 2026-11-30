const fs = require('node:fs');
const path = require('node:path');

const joke = "I don't test in production, but production keeps testing me.";
const chars = [...joke].length;
if (chars < 1 || chars > 140 || joke.includes('\n')) {
  throw new Error(`entry.txt must be one line of 1-140 characters; got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), joke, 'utf8');
