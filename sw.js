/* Hub service worker: caches only the hub page, its app list and its icons.
   Each app has its own address and its own service worker for its own files. */
const CACHE='hub-v11';
const OWN=['/','/index.html','/apps.json','/manifest.webmanifest','/logo.png','/icon-192.png','/icon-512.png',
  '/icons/bha-builder.png','/icons/issues.png','/icons/trailer-supplies.png','/icons/certs.png','/icons/whiteboard.png','/boreal-signin.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(OWN.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hub-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET'||!OWN.includes(u.pathname))return; // leave everything else alone
  const key=u.pathname==='/index.html'?'/':u.pathname;
  if(key==='/'||key==='/apps.json'){ // fresh when online, cached when not
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key)));
  }else e.respondWith(caches.match(u.pathname).then(r=>r||fetch(e.request)));
});
