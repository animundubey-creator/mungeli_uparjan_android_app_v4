const CACHE_NAME = 'mungeli-uparjan-pwa-v56';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
