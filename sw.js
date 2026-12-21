// Офлайн-режим: всё приложение кладётся в кэш при установке; при обновлении версии кэш меняется
const V='planer-v5';
const FILES=['./','./index.html','./manifest.webmanifest','./orb-gl.js','./vendor/three.module.min.js','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png',
  './fonts/CormorantGaramond-500.ttf','./fonts/CormorantGaramond-500i.ttf','./fonts/CormorantGaramond-600.ttf','./fonts/Montserrat-400.ttf','./fonts/Montserrat-500.ttf','./fonts/Montserrat-600.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
// сначала сеть (чтобы обновления доходили), без сети — из кэша
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
