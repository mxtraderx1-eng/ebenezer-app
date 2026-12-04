// Substitui o app antigo: limpa o cache, se desliga e mostra a tela do novo endereço
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of cs) { try { await c.navigate(self.registration.scope); } catch (_) {} }
  })());
});
self.addEventListener('fetch', function(){}); 
