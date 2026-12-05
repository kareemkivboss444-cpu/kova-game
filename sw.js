var C='kova-v2';
var PRE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return Promise.all(PRE.map(function(u){return c.add(u).catch(function(){});}));}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(e.request).then(function(hit){
      var net=fetch(e.request).then(function(n){if(n&&(n.ok||n.type==='opaque'))c.put(e.request,n.clone());return n;}).catch(function(){return hit||c.match('./index.html');});
      return hit||net;
    });
  }));
});
