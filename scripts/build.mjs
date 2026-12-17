// Build the interface and press documents from this commit. Fetch only
// approved public media and the press photo archive, never the audio API.
import {mkdir, readFile, writeFile, rm, rename} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {site,core,films,documents,allowedFile} from '../src/policy.mjs';
import {discover,prepareText,manifestImages,galleryPhotos} from './prepare.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=join(root,'.cache','site');
const out=join(root,'dist');
const maxBytes=24*1024*1024;

const localFiles=new Set(['/', ...core, ...documents.filter(path=>!path.endsWith('.zip'))]);
const relative=path=>path==='/'?'index.html':path.slice(1);

function validate(path,b) {
  if (!b.length || b.length>maxBytes || /^(?:ID3|fLaC|OggS)/.test(b.toString('ascii',0,4)) ||
      b.toString('ascii',8,12)==='WAVE') throw Error('Unsafe or empty file '+path);
  if (path.endsWith('.pdf') && (b.toString('ascii',0,5)!=='%PDF-' ||
      b.includes('/EmbeddedFile') || b.includes('/RichMedia') || b.includes('/Sound '))) throw Error('Unexpected PDF');
  if (path.endsWith('.zip') && (b.readUInt32LE(0)!==0x04034b50 ||
      /\.(?:mp3|flac|wav|m4a|ogg|aac|opus|aiff?)(?:\x00|\x50|$)/i.test(b.toString('latin1')))) throw Error('Unexpected photo archive');
  if (path.endsWith('.mp4') && b.toString('ascii',4,8)!=='ftyp') throw Error('Invalid public video');
  if (path.endsWith('.webp') && b.toString('ascii',8,12)!=='WEBP') throw Error('Invalid cover');
  return b;
}

async function get(path) {
  if (path!=='/' && !allowedFile(path)) throw Error('Refusing private or unknown file');
  if (localFiles.has(path)) return validate(path,await readFile(join(root,'web',relative(path))));
  for (let tries=0; tries<3; ++tries) {
    try {
      const res=await fetch(site+path, {redirect:'error',signal:AbortSignal.timeout(45000)});
      if (res.status!==200) throw Error(path+' returned '+res.status);
      const type=res.headers.get('content-type')||'';
      if (/audio\//i.test(type) || /text\/html/i.test(type)) throw Error('Unexpected content type at '+path);
      if (Number(res.headers.get('content-length'))>maxBytes) throw Error('File too large '+path);
      return validate(path,Buffer.from(await res.arrayBuffer()));
    } catch (err) {
      if (tries===2) throw err;
      await new Promise(resolve=>setTimeout(resolve,750*(tries+1)));
    }
  }
}

async function save(path,data) {
  const dest=join(dir,relative(path));
  await mkdir(dirname(dest),{recursive:true});
  await writeFile(dest,data);
}
async function runLimited(values,fn) {
  const todo=[...values];
  await Promise.all(Array.from({length:4},async()=>{
    while (todo.length) await fn(todo.shift());
  }));
}

await rm(dir,{recursive:true,force:true});
await mkdir(dir,{recursive:true});
const extras=new Set([...documents,...films,...films.map(p=>p.replace('.mp4','.webp'))]);
let manifest='';
await runLimited(['/',...core],async path=>{
  const body=prepareText(path,(await get(path)).toString('utf8'));
  if (path.endsWith('/content.js')) manifest=body;
  for (const file of discover(body)) extras.add(file);
  await save(path,body);
});
for (const image of galleryPhotos(manifest)) extras.add(image);
for (const image of manifestImages(manifest,extras)) extras.add(image);
for (const folder of ['art','photos','fonts','media']) {
  const names=[...extras].filter(p=>p.startsWith('/presskit/'+folder+'/')).map(p=>p.split('/').pop());
  console.log(folder+' ('+names.length+') '+names.sort().join(', '));
}
if (extras.size>100) throw Error('Unexpected number of public assets');
await runLimited(extras,async path=>{
  const data=await get(path);
  if (path.endsWith('.txt')) prepareText(path,data.toString('utf8'));
  await save(path,data);
});
await writeFile(join(dir,'_headers'),[
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  X-Frame-Options: SAMEORIGIN',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  "  Content-Security-Policy: frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  '/presskit/*.js',
  '  Cache-Control: public, max-age=0, must-revalidate',
  '/presskit/Nusayb_Official_Press_Kit.pdf',
  '  Content-Disposition: attachment; filename="Nusayb_Official_Press_Kit.pdf"',
  '/presskit/Nusayb-persfotos.zip',
  '  Content-Disposition: attachment; filename="Nusayb-persfotos.zip"',
  ''
].join('\n'));
await rm(out,{recursive:true,force:true});
await rename(dir,out);
console.log('Public press kit ready in dist. '+(core.length+1+extras.size)+' verified files. No audio or credentials.');
