import fs from 'node:fs';
const [, , type, ...rest] = process.argv;
const title = rest.join(' ').trim();
const dirs = { company: 'companies', sector: 'sectors', case: 'cases', valuation: 'valuations', research: 'research' };
if (!dirs[type] || !title) {
  console.log('usage: npm run new -- <company|sector|case|valuation|research> "Title"');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const out = `src/content/${dirs[type]}/${slug}.md`;
if (fs.existsSync(out)) { console.log(`${out} already exists`); process.exit(1); }
fs.mkdirSync(`src/content/${dirs[type]}`, { recursive: true });
fs.writeFileSync(out, fs.readFileSync(`templates/${type}.md`, 'utf8').replace('{{title}}', title).replace('{{date}}', new Date().toISOString().slice(0, 10)));
console.log(`created ${out} (draft: true, set false to publish)`);
