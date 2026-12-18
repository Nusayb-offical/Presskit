// The central service checks the Access signature and the specific application for this origin.
export const site = 'https://nusayb-presskit.serenemagpie3.chatgpt.site';
export const origin = 'https://presskit.nusayb.com';
export const legacyOrigin = 'https://presskit.nusaybkamil.workers.dev';
// The two names share one Access application. Do not trust sibling subdomains.
export const acceptsOrigin = value => value === origin || value === legacyOrigin;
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
// Only these verified press files can be served from private storage.
export const pressMedia = new Set([
  "/presskit/Nusayb_Official_Press_Kit.pdf",
  "/presskit/Nusayb-persfotos.zip",
  "/presskit/art/door.webp",
  "/presskit/art/fly.webp",
  "/presskit/art/here.webp",
  "/presskit/art/stralen.webp",
  "/presskit/fonts/CormorantGaramond_400Regular.woff",
  "/presskit/fonts/CormorantGaramond_700Bold.woff",
  "/presskit/fonts/DMSans_400Regular.woff",
  "/presskit/fonts/DMSans_700Bold.woff",
  "/presskit/media/duo.mp4",
  "/presskit/media/duo.webp",
  "/presskit/media/keys.mp4",
  "/presskit/media/keys.webp",
  "/presskit/media/meervaart.mp4",
  "/presskit/media/meervaart.webp",
  "/presskit/media/melkweg.mp4",
  "/presskit/media/melkweg.webp",
  "/presskit/media/solo.mp4",
  "/presskit/media/solo.webp",
  "/presskit/photos/aan-het-water.webp",
  "/presskit/photos/amsterdam.webp",
  "/presskit/photos/hoofdfoto.webp",
  "/presskit/photos/kunstbende-gitaar.webp",
  "/presskit/photos/kunstbende-zang.webp",
  "/presskit/photos/nusayb.webp",
  "/presskit/photos/piano.webp",
  "/presskit/photos/podium.webp"
]);
export const films = [...pressMedia].filter(p=>p.endsWith('.mp4'));
export function publicMedia(path) { return pressMedia.has(path); }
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
