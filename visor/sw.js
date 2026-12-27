// Visor sin internet: guarda en el celular todo lo que el visor descarga (página, modelo, three.js).
const CACHE='visor-v3';
const BASE=['./','index.html','ejes.json','modelo.json','modelo.js','n36_web.json','n36.js','ramal_web.json','ramal.js','nver_web.json','nver.js','faltantes_web.json','faltantes.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),pagina=url.origin===location.origin&&(url.pathname.endsWith('/')||url.pathname.endsWith('.html'));
  // la página: primero internet (para tener la última versión), si no hay, la guardada
  if(pagina){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));return}
  // modelo, datos y three.js: lo guardado primero (no se vuelve a bajar), si no está, internet y se guarda
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})))});
