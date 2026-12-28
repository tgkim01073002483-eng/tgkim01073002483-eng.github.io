// 태경이네 앱 첫 화면만 맡아요. 다른 앱 폴더(태경쓰 플랜, 백업본 등)는 건드리지 않아요.
// 네트워크 우선: 항상 새 버전을 먼저 받고, 인터넷이 없을 때만 저장된 첫 화면을 보여줘요.
const C='hub-v1',HUB=['/','/index.html','/icon-192.png','/icon-512.png','/manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(HUB)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hub-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||!HUB.includes(u.pathname))return;
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/'))));
});
