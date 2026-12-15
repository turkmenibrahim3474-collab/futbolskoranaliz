// FutbolSkorAnaliz - sw.js V31 - 15 Aralik 2026 - cache sifirlandi
var CACHE='fsa-v31';
var CORE=['./','./index.html','./manifest.json'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE); }).catch(function(){}));
  self.skipWaiting();
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function(e){
  var url=new URL(e.request.url);
  if(url.pathname.endsWith('index.html') || url.pathname.endsWith('/futbolskoranaliz') || url.pathname.endsWith('/futbolskoranaliz/')){
    e.respondWith(fetch(e.request).then(function(res){ var copy=res.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); return res; }).catch(function(){ return caches.match(e.request); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){ if(hit) return hit; return fetch(e.request).then(function(res){ if(res.ok){ var copy=res.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); } return res; }); }).catch(function(){ return caches.match('./index.html'); }));
});
