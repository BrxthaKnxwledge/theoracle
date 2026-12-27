const CACHE='the-oracle-v26';
/* Audit v59: CacheStorage is origin-wide and this origin is shared
   with sibling apps. Activation cleanup deletes ONLY this app's own
   obsolete caches (prefix allowlist), never sibling caches. */
const OWN_CACHE_PREFIXES = ['the-oracle-'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&OWN_CACHE_PREFIXES.some(p=>k.startsWith(p))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Network-first for the app shell so new tabs/fixes appear immediately; cache is offline fallback only.
// API/data requests always go to network (never cached).
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 const shell=url.origin===location.origin&&/\/(index\.html)?$/.test(url.pathname);
 if(e.request.mode==='navigate'||shell){
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put('index.html',copy));return r}).catch(()=>caches.match('index.html')));
 }else if(url.origin===location.origin){
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 }
});
