// Public addresses only. The approved deployment is separate from MijnPortfolio.
export const site = 'https://nusayb-presskit.serenemagpie3.chatgpt.site';
export const origin = 'https://presskit.nusaybkamil.workers.dev';
export const durations = Object.freeze({
  'lets-fly': 27, 'here-for-you': 16, 'lock-the-door': 20, 'stralen-in-de-ruimte': 19
});
export const documents = [
  '/presskit/Nusayb_Official_Press_Kit.pdf',
  '/presskit/Nusayb_Biography.txt',
  '/presskit/Nusayb-persfotos.zip'
];
export const core = [
  '/presskit/app.js', '/presskit/content.js', '/presskit/preview.js',
  '/presskit/style.css', '/presskit/haze.svg', '/presskit/mark.svg'
];
// The public performance videos are distinct from the four studio previews.
export const films = ['meervaart','melkweg','duo','solo','keys'].map(k => '/presskit/media/'+k+'.mp4');

export function publicMedia(path) {
  return films.includes(path) ||
    /^\/presskit\/(?:art|photos|media)\/[a-zA-Z0-9_-]+\.(?:webp|jpe?g|png|avif)$/i.test(path) ||
    /^\/presskit\/fonts\/[a-zA-Z0-9_-]+\.(?:woff2?|ttf)$/i.test(path);
}
export function allowedFile(path) {
  return documents.includes(path) || core.includes(path) || publicMedia(path);
}
export function isPreviewBody(route,x) {
  if (!x || Array.isArray(x) || !Object.hasOwn(durations,x.slug) ||
      typeof x.slug !== 'string' || typeof x.client !== 'string' ||
      !/^04[0-9a-f]{128}$/.test(x.client)) return false;
  if (route === '/api/listen') return Object.keys(x).length === 2;
  return route === '/api/part' && Object.keys(x).length === 6 &&
    Number.isSafeInteger(x.expires) &&
    typeof x.mac === 'string' && /^[a-f0-9]{64}$/.test(x.mac) &&
    typeof x.nonce === 'string' && /^[a-f0-9]{32}$/.test(x.nonce) &&
    Number.isInteger(x.part) && x.part >= 0 && x.part < Math.ceil(durations[x.slug]/4);
}
