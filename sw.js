// network first, saved copy when offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(res=>{if(res.status==200){const c=res.clone();caches.open('veylora').then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
