/* Hub service worker: caches only the hub page, its app list and its icons.
   Each app has its own address and its own service worker for its own files. */
const CACHE='hub-v22';
const OWN=['/','/index.html','/apps.json','/manifest.webmanifest','/logo.png','/icon-192.png','/icon-512.png',
  '/icons/bha-builder.png','/icons/issues.png','/icons/trailer-supplies.png','/icons/certs.png','/icons/pjha.png','/icons/crew.png','/icons/bha-qc.png','/icons/whiteboard.png','/icons/qc-review.png','/icons/xo-notes.png','/icons/maintenance.png','/icons/runs.png','/icons/line-records.png','/boreal-signin.js'];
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

/* Phone notifications (turned on from the hub's "Turn on notifications" box). api.borealpd.com sends them encrypted
   (repo boreal-api, src/apps/push.js); each one says what to show and which page to open when tapped. */
self.addEventListener('push',e=>{
  let m={};try{m=e.data?e.data.json():{}}catch(_){m={body:e.data&&e.data.text()}}
  const title=m.title||'Boreal Apps';
  e.waitUntil(self.registration.showNotification(title,{body:m.body||'',icon:'/icon-192.png',badge:'/icon-192.png',
    tag:m.tag||undefined,renotify:!!m.tag,requireInteraction:/^pjha-/.test(m.tag||''),data:{url:m.url||'/'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  let url='/';try{const u=new URL((e.notification.data&&e.notification.data.url)||'/',location.origin);
    if(u.protocol==='https:'&&(u.hostname==='borealpd.com'||u.hostname.endsWith('.borealpd.com')))url=u.href}catch(_){}
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list)if(c.url===url&&'focus' in c)return c.focus();
    return self.clients.openWindow(url);
  }));
});
