// Svebo Tai Chi: works offline after the first visit.
const V='taichi-v3';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "img/f01.jpg", "img/f02.jpg", "img/f03.jpg", "img/f04.jpg", "img/f05.jpg", "img/f06.jpg", "img/f07.jpg", "img/f08.jpg", "img/f09.jpg", "img/f10.jpg", "img/f11.jpg", "img/f12.jpg", "img/f13.jpg", "img/f14.jpg", "img/m01.jpg", "img/m02.jpg", "img/m03.jpg", "img/m04.jpg", "img/m05.jpg", "img/m06.jpg", "img/m07.jpg", "img/m08.jpg", "img/m09.jpg", "img/m10.jpg", "img/m11.jpg", "img/m12.jpg", "img/m13.jpg", "img/m14.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok&&(res.type==='basic'||res.type==='cors')){const copy=res.clone();caches.open(V).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
