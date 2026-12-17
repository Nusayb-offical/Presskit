// Check references to files selected dynamically by the live gallery.
import { readFile, readdir } from 'node:fs/promises';
import { galleryPhotos,readArray } from './prepare.mjs';
import { durations, films, documents } from '../src/policy.mjs';
const output=new URL('../dist/',import.meta.url);
const files=await readdir(output,{recursive:true});
const all=new Set(files.map(x=>'/'+x.replaceAll('\\','/')));
const read=name=>readFile(new URL(name,output),'utf8');
const [manifest,page,player]=await Promise.all(['presskit/content.js','index.html','presskit/preview.js'].map(read));

if (!/endpoint\s*=\s*['"]\/api\/['"]/.test(player) || !page.includes('Nusayb') ||
     files.some(f=>/\.(mp3|wav|flac|aac|ogg|pem|key|env|opus)$/i.test(f))) throw Error('Unexpected public build');
const photos=galleryPhotos(manifest),tracks=readArray(manifest,'tracks');
if (photos.length<8 || new Set(photos).size!==photos.length) throw Error('Incomplete press photo gallery');
if (tracks.length!==4 || new Set(tracks.map(t=>t.slug)).size!==4) throw Error('Invalid studio selection');
const covers=[];
for (const track of tracks) {
  const status=['lets-fly','stralen-in-de-ruimte'].includes(track.slug)?'Demo':'Coming Soon';
  if (!Object.hasOwn(durations,track.slug) || track.seconds!==durations[track.slug] ||
      track.status!==status) throw Error('Check track status or approved preview duration');
  covers.push('/presskit/'+track.art.replace(/^\/?presskit\//,''));
}
if (new Set(covers).size!==4) throw Error('Missing album art');
for (const path of [...documents,...photos,...films,...covers,'/presskit/app.js','/presskit/content.js']) {
  if (!all.has(path)) throw Error('Missing '+path);
}
console.log('Verified '+photos.length+' photos, '+films.length+' live clips, the PDF, four covers, durations and statuses.');
