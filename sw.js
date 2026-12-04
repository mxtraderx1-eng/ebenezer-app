// Substitui o app antigo: limpa o cache, se desliga e leva para o novo endereço
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    for (const c of cs) { try { c.navigate('https://ebenezerstellamaris.github.io/' + (new URL(c.url).hash || '')); } catch (_) {} }
  })());
});
