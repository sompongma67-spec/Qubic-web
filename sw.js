/* SUOMSIANG CRYPTO service worker: app shell cache so the app installs and opens fast. Live data is never cached. */
const V='suomsiang-v3';
const SHELL=['./','index.html','manifest.webmanifest','favicon.ico','brand/suomsiang-icon-192.png','brand/suomsiang-icon-512.png','qubic-logo.png','qubic-badge.png','qubicswap-cover.jpg','gta/index.html','gta/style.css','gta/game.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  const u=new URL(r.url);
  /* the 3D engine for GTA Thailand is cached after the first load, so the game can start offline later */
  if(r.method==='GET'&&/\/three@0\.160\.0\/build\/three\.module\.js$/.test(u.pathname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));return}
  if(r.method!=='GET'||u.origin!==location.origin)return;   /* RPC, prices and fonts always go to the network */
  if(r.mode==='navigate'){
    /* cache each page under its own address (the GTA frame is also a navigation, so it must not overwrite the main page) */
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
    return}
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>m);return m||net}))});
