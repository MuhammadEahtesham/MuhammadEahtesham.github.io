// Lists every placeholder that still needs real content.
import { readFileSync, readdirSync } from 'node:fs';

let count = 0;
const report = (file, line, text) => {
  count += 1;
  console.log(`${file}:${line}  ${text}`);
};

for (const dir of ['src/data', 'src/content']) {
  for (const name of readdirSync(dir, { recursive: true }).sort()) {
    if (!/\.(ts|md)$/.test(name)) continue;
    const file = `${dir}/${name}`;
    readFileSync(file, 'utf8').split('\n').forEach((text, i) => {
      if (/^\s*(\*|\/)/.test(text) || name === 'i18n.ts') return;
      for (const m of text.matchAll(/\[\[(.+?)\]\]|<mark>(.+?)<\/mark>/g)) report(file, i + 1, m[1] ?? m[2]);
      if (name === 'site.ts' && /''/.test(text)) report(file, i + 1, `empty: ${text.trim()}`);
    });
  }
}
console.log(count ? `\n${count} placeholders left.` : 'No placeholders left. Set draft to false in src/data/site.ts.');
