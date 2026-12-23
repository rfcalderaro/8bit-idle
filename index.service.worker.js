// desliga o cache antigo do jogo; nao guarda mais nada
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
	for (const k of await caches.keys()) if (k.startsWith('AnimeIdle-sw-cache-')) await caches.delete(k);
	await self.registration.unregister();
})()));
