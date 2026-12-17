// Check references to files selected dynamically by the live gallery.
import { readFile, readdir } from 'node:fs/promises';
const output=new URL('../dist/',import.meta.url);
const files=await readdir(output,{recursive:true});
const all=new Set(files.map(x=>'/'+x));
const read=name=>readFile(new URL(name,output),'utf8');
const [app,manifest,page,player]=await Promise.all(['presskit/app.js','presskit/content.js','index.html','presskit/preview.js'].map(read));

if (!player.includes("endpoint='/api/'") || !page.includes('Nusayb') ||
     files.some(f=>/\.(mp3|wav|flac|aac|ogg|pem|key|env|opus)$/i.test(f))) throw Error('Unexpected public build');
for (const path of ['/presskit/Nusayb_Official_Press_Kit.pdf','/presskit/Nusayb-persfotos.zip','/presskit/app.js','/presskit/content.js']) {
  if (!all.has(path)) throw Error('Missing '+path);
}

const galleryTemplates=app.split(/\r?\n/).filter(line=>/photos\/|\.webp|\.photo[s]?\b/.test(line));
for (const line of galleryTemplates) console.log('Gallery reference: '+line.trim().slice(0,160));
const imageNames=[...manifest.matchAll(/[\w.%/-]+\.(?:webp|jpe?g|png|avif)\b/gi)].map(m=>m[0]);
console.log('Public image filenames: '+[...new Set(imageNames)].join(', ').slice(0,850));
const fields=new Set();
for (const m of manifest.matchAll(/["'](\w+)["']\s*:/g)) fields.add(m[1]);
console.log('Manifest fields: '+[...fields].join(', ').slice(0,460));
if (files.filter(f=>f.startsWith('presskit/art/')).length<4) throw Error('Missing album art');
