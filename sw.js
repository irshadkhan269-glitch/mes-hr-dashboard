const C='mes-hr-v1';
const XLSX_URL='https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(async c=>{
    await c.addAll(['/','/manifest.webmanifest','/icon.svg']);
    try{await c.put(XLSX_URL,await fetch(new Request(XLSX_URL,{mode:'no-cors'})))}catch(x){}
  }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(r.url===XLSX_URL){
    e.respondWith(caches.match(XLSX_URL).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(XLSX_URL,cp));return res})));
    return;
  }
  if(u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'/':r;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}
    return res;
  }).catch(()=>caches.match(key).then(h=>h||Response.error())));
});
