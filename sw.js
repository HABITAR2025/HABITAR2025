const V="habitar-v1";
const SHELL=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
const CDN=["https://cdn.tailwindcss.com/","https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js","https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdfobject/2.1.1/pdfobject.min.js"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})));await Promise.all(CDN.map(u=>fetch(new Request(u,{mode:"no-cors"})).then(r=>c.put(u,r)).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.hostname==="script.google.com"||u.hostname.endsWith("googleusercontent.com"))return;
  if(r.mode==="navigate"){
    e.respondWith((async()=>{
      const cached=()=>caches.match("index.html").then(m=>m||caches.match("./"));
      try{
        const net=fetch(r).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(V).then(ca=>ca.put("index.html",c))}return x});
        const t=new Promise((_,no)=>setTimeout(()=>no(new Error("lento")),4000));
        const x=await Promise.race([net,t]);return x;
      }catch(_){const m=await cached();if(m)return m;return fetch(r)}
    })());return}
  e.respondWith(caches.match(r).then(m=>{
    const f=fetch(r).then(x=>{if(x&&(x.ok||x.type==="opaque")){const c=x.clone();caches.open(V).then(ca=>ca.put(r,c))}return x}).catch(()=>m);
    return m||f}))});
