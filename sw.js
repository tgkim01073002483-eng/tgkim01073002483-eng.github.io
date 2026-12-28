// 첫 화면을 원래대로 돌리면서 예전 설치 기능을 지워요. 이미 설치된 기기에서도 스스로 꺼지고 저장된 사본을 지워요.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hub-')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));
