const base='ruzyne-escape-',ver=base+'0.2.0';
const assets=['./','index.html','common.js','story.css','cela.html','bludiste.html','chase.html','portrait.png','title.png','icon.png','manifest.webmanifest'];
self.oninstall=e=>e.waitUntil(caches.open(ver).then(c=>c.addAll(assets)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(base)&&k!==ver).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(ver).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
};
