const CACHE = 'piggyfit-v14';
const ASSETS = ['./','./index.html','./base.css','./styles.css','./app.js','./assets/brand/piggyfit-mark.png','./assets/brand/player-level-badge.png','./assets/achievements/first-bite.png','./assets/achievements/three-meals.png','./assets/achievements/first-pig.png','./assets/achievements/three-day-streak.png','./assets/achievements/collector.png','./assets/achievements/level-five.png','./assets/achievements/first-weigh.png','./assets/achievements/move-start.png','./assets/achievements/breakfast-seven.png','./assets/achievements/light-seven.png','./assets/achievements/week-companion.png','./assets/achievements/sweat-100.png','./assets/achievements/meal-30.png','./assets/achievements/weight-10.png','./assets/achievements/theme-player.png','./assets/achievements/legendary-meeting.png','./assets/themes/theme-pink.png','./assets/themes/theme-mint.png','./assets/themes/theme-sunset.png','./assets/themes/theme-sky.png','./assets/meals/breakfast.png','./assets/meals/lunch.png','./assets/meals/dinner.png','./assets/backup-pig.png','./assets/goal-scale.png','./assets/levels/lv01.png','./assets/levels/lv02.png','./assets/levels/lv03.png','./assets/levels/lv04.png','./assets/levels/lv05.png','./assets/levels/lv06.png','./assets/levels/lv07.png','./assets/levels/lv08.png','./assets/levels/lv09.png','./assets/levels/lv10.png','./assets/levels/lv11.png','./assets/levels/lv12.png','./assets/levels/lv13.png','./assets/levels/lv14.png','./assets/levels/lv15.png','./assets/levels/lv16.png','./assets/levels/lv17.png','./assets/levels/lv18.png','./assets/levels/lv19.png','./assets/levels/lv20.png','./assets/pigs/pig-data.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(event.request)));
});
