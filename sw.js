const id='qingyu-fc5cd8bf662568', files=["index.html", "ledger.js", "inflate.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"]
self.addEventListener('install',e=>e.waitUntil(caches.open(id).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('qingyu-')&&key!==id)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const f=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(files.includes(f))e.respondWith(caches.open(id).then(async c=>(await c.match(f))||fetch(e.request)))
})
