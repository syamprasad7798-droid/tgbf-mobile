import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const source = path.resolve(process.argv[2]);
const dist = path.join(source, 'dist');
const base = new URL(process.env.SITE_URL).pathname.replace(/\/$/, '') + '/';
execFileSync(process.execPath, ['build-pages.mjs'], {cwd: source, stdio: 'inherit'});
for (const file of ['manifest.webmanifest','assets/icon-192.png','assets/icon-512.png']) {
  await copyFile(file, path.join(dist,file));
}
const entries = await readdir(dist,{recursive:true,withFileTypes:true});
const files = entries.filter(e=>e.isFile()).map(e=>path.relative(dist,path.join(e.parentPath,e.name))).sort();
const hash = createHash('sha256');
const routes = [];
for (const file of files) {
  const target = path.join(dist,file);
  if (file.endsWith('.html')) {
    const html = await readFile(target,'utf8');
    const install = `<link rel="manifest" href="${base}manifest.webmanifest"><script type="module" src="${base}mobile.js"></script>`;
    await writeFile(target,html.replace('</head>',install+'</head>'));
  }
  hash.update(file).update(await readFile(target));
  routes.push('./'+file.replace(/(^|\/)index\.html$/,'$1'));
}
await copyFile('mobile.js',path.join(dist,'mobile.js'));
hash.update(await readFile('mobile.js'));
routes.push('./mobile.js');
const worker = await readFile('sw.js','utf8');
hash.update(worker);
await writeFile(path.join(dist,'sw.js'),worker.replace('__VERSION__',hash.digest('hex').slice(0,16)).replace('/* FILES */[]',JSON.stringify(routes)));
