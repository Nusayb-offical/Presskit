// Workers Builds can call the deploy command without an explicit build.
// A preceding "npm run build" has already produced a fresh snapshot.
import { stat } from 'node:fs/promises';
const page = await stat(new URL('../dist/index.html',import.meta.url)).catch(()=>null);
if (!page || Date.now()-page.mtimeMs>300000) await import('./build.mjs');
await import('./inspect.mjs');
