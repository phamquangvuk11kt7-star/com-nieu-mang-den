// Có mạng: luôn lấy bản mới nhất. Mất mạng: mở bản đã lưu. Không đụng tới dữ liệu Firestore.
const C='mang-den-1',VO=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(VO)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mang-den-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const luu=(q,r)=>{if(r.ok||r.type==='opaque'){const b=r.clone();caches.open(C).then(c=>c.put(q,b))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(u.origin===location.origin)e.respondWith(fetch(q).then(r=>luu(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./'):Response.error()))));
  else if(u.hostname==='www.gstatic.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>luu(q,r))))});