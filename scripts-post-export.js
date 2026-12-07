const fs = require('fs');
const path = require('path');

const appName = 'yarn-stock';
const dist = path.resolve('dist');
const publicDir = path.resolve('public');

for (const file of ['manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png']) {
  fs.copyFileSync(path.join(publicDir, file), path.join(dist, file));
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const precache = walk(dist)
  .map((file) => './' + path.relative(dist, file).split(path.sep).join('/'))
  .filter((file) => file !== './sw.js');

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(
  '<head>',
  '<head><link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon-192.png"><meta name="theme-color" content="#f6f1e9"><script>if("serviceWorker" in navigator){addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"))}</script>'
);
fs.writeFileSync(htmlPath, html);

const worker = `const CACHE='${appName}-v1';\nconst PRECACHE=${JSON.stringify(precache)};\nself.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(PRECACHE)).then(()=>self.skipWaiting())));\nself.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(()=>event.request.mode==='navigate'?caches.match('./index.html'):Promise.reject(new Error('Offline asset unavailable')))));});\n`;
fs.writeFileSync(path.join(dist, 'sw.js'), worker);
console.log(`PWA files prepared. Pre-cached ${precache.length} files.`);
