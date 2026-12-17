const CACHE='daylight-v10';
const ASSETS=['./','./index.html','./styles-v6.css','./app-v4.js','./boot-v6.js','./auth-config.js','./manifest.webmanifest','./icon.svg','./models/AuthModel-v5.js','./views/AuthView-v5.js','./controllers/AuthController-v6.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res}).catch(()=>caches.match('./'))))});

