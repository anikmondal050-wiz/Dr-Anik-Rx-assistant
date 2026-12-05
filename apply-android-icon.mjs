import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('android/app/src/main/res');
const source = path.resolve('android-res-icons');
if (!fs.existsSync(root)) throw new Error('Android project not found. Run npx cap add android first.');

function copyTree(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const a = path.join(src, entry.name);
    const b = path.join(dest, entry.name);
    if (entry.isDirectory()) copyTree(a, b);
    else fs.copyFileSync(a, b);
  }
}
for (const name of fs.readdirSync(source)) {
  copyTree(path.join(source, name), path.join(root, name));
}
console.log('Applied Dr. Anik Rx Assistant launcher icons.');
