// เปิดได้ตอนไม่มีเน็ต: ลองโหลดของใหม่ก่อน ถ้าไม่ได้ใช้ของที่เก็บไว้
const C='worklog-2',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('worklog-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  const net=()=>fetch(e.request,font?{}:{cache:'no-cache'}).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  e.respondWith(font?caches.match(e.request).then(h=>h||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
