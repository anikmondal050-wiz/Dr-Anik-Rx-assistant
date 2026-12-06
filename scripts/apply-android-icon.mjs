
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('android/app/src/main/res');
const source = path.resolve('android-res-icons');

if (!fs.existsSync(root)) {
  throw new Error('Android project not found. Run npx cap add android first.');
}

function copyTree(src, dest) {
  fs.mkdirSync(dest, { recursive: true });

  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const a = path.join(src, entry.name);
    const b = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyTree(a, b);
    } else {
      fs.copyFileSync(a, b);
    }
  }
}

for (const name of fs.readdirSync(source)) {
  copyTree(path.join(source, name), path.join(root, name));
}

// Remove the generated Android foreground override.
// This allows the custom foreground PNG to be selected.
const generatedForeground = path.join(
  root,
  'drawable-v24',
  'ic_launcher_foreground.xml'
);

const customForeground = path.join(
  root,
  'drawable',
  'ic_launcher_foreground.png'
);

if (
  fs.existsSync(generatedForeground) &&
  fs.existsSync(customForeground)
) {
  fs.rmSync(generatedForeground);
  console.log('Removed conflicting default launcher foreground.');
}

console.log('Custom Dr. Anik Rx Assistant icon applied.');
