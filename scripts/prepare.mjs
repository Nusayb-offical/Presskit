import { site, core, allowedFile, publicMedia } from '../src/policy.mjs';

export function discover(text) {
  const out=new Set();
  for (const match of text.matchAll(/(?:^|[\s"'=(\x60:])((?:\.?\/)?(?:presskit\/)?(?:art|photos|media|fonts)\/[a-zA-Z0-9_-]+\.[a-zA-Z0-9]{2,5})/gm)) {
    const path='/presskit/'+match[1].replace(/^(?:\.?\/)?(?:presskit\/)?/,'');
    if (publicMedia(path)) out.add(path);
  }
  return out;
}

export function prepareText(path,body) {
  if (path!=='/' && !core.includes(path) && !allowedFile(path)) throw Error('Unknown document');
  if (/(?:data:audio\/|\.(?:wav|flac|mp3|m4a|ogg|aac|opus|aiff?)(?=[?"'\x60)\s#]|$)|\/presskit\/audio\/)/i.test(body)) {
    throw Error('A source document refers to an unapproved recording');
  }
  if (path==='/' && (!body.includes('Nusayb') || !body.includes('/presskit/app.js') ||
      !body.includes('id="music"') || !body.includes('id="listen"'))) {
    throw Error('The public press kit could not be verified');
  }
  if (path.endsWith('/preview.js')) {
    if (!body.includes(site+'/api/') || !body.includes("post('listen'") ||
        !body.includes("post('part'") || !body.includes('AES-GCM')) throw Error('Unexpected preview protocol');
    return body.replaceAll(site+'/api/', '/api/');
  }
  return body.replaceAll(site+'/presskit/', '/presskit/');
}

// The published gallery also uses bare filenames from its content manifest.
// Combine them with their known public folders before packaging static assets.
export function manifestImages(content,existing) {
  const planned=new Set([...existing].map(p=>p.split('/').pop()));
  const result=new Set();
  for (const match of content.matchAll(/(?:["']?([\w-]+)["']?\s*:\s*)?["']([a-z0-9_-]+\.(?:webp|png|jpe?g|avif))["']/gi)) {
    const [,field,name]=match;
    if (planned.has(name)) continue;
    const art=/^(?:art|cover|artwork|album)$/i.test(field||'') ||
      /^(?:lets-?fly|here-?for-?you|lock-?the-?door|stralen-?in-?de-?ruimte)\./i.test(name);
    const path='/presskit/'+(art?'art/':'photos/')+name;
    if (publicMedia(path)) result.add(path);
  }
  return result;
}
