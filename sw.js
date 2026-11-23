/* Hub service worker: caches only the hub page and its icons.
   Each app (/bha-builder/, /trailer-supplies/, /timesheet/) has its own service worker for its own files. */
const CACHE='hub-v3';
const OWN=['/','/index.html','/manifest.webmanifest','/logo.png','/icon-192.png','/icon-512.png',
  '/bha-builder/icon-192.png','/trailer-supplies/icon-192.png','/timesheet/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(OWN.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hub-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET'||!OWN.includes(u.pathname))return; // leave everything else alone
  if(u.pathname==='/'||u.pathname==='/index.html'){ // fresh when online, cached when not
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('/',c));return r}).catch(()=>caches.match('/')));
  }else e.respondWith(caches.match(u.pathname).then(r=>r||fetch(e.request)));
});
