"use strict";
// Las únicas respuestas elegibles son archivos públicos. Supabase, enlaces
// de autenticación y documentos del usuario nunca pasan por respondWith.
const cacheName="maynerops-shell-5";
const scope=self.registration.scope;
const shell=["./","index.html","styles.css?v=5","datos.js?v=5","auth.js?v=5","app.js?v=5",
  "manifest.json","assets/icon-192.png","assets/icon-512.png","assets/escuelas/login-hero.jpg"];
const absolute=path=>new URL(path,scope).href;
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(
    shell.map(path=>new Request(absolute(path),{cache:"reload"})))));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys
    .filter(k=>k.startsWith("maynerops-shell-")&&k!==cacheName).map(k=>caches.delete(k)))));
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET"||req.headers.has("authorization"))return;
  const url=new URL(req.url);
  const font=req.destination==="font"&&url.origin==="https://fonts.gstatic.com";
  const path=req.url.startsWith(scope)?req.url.slice(scope.length):null;
  if(!font&&path===null)return;
  const media=font||/^assets\/[a-z0-9/-]+\.(jpg|png|webp|woff2)$/.test(path);
  const code=/^(?:(?:index\.html|manifest\.json|styles\.css|(?:datos|auth|app)\.js)(?:\?v=\d+)?)?$/.test(path);
  if(!media&&!code)return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    if(media){
      const cached=await cache.match(req);
      if(cached)return cached;
    }
    let response;
    try{response=await fetch(req,{cache:"no-cache"})}
    catch(error){return await cache.match(req)||Promise.reject(error)}
    if(response.ok&&!response.redirected)await cache.put(req,response.clone()).catch(()=>{});
    return response;
  })());
});
