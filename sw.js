'use strict';
// Network first for the application shell, keeping the last successful release offline.
const CACHE_NAME='bible-study-app-shell-v51';
const ROOT=new URL('./',self.location.href);
const SHELL=new URL('index.html',ROOT).href;
async function network(request,ms=7000){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms);try{return await fetch(request,{cache:'no-store',signal:ctl.signal})}finally{clearTimeout(t)}}
const extras=['manifest.webmanifest','app-192.png','app-512.png','Icon-180.PNG','edition-art-v5.css','life-studies-v51.js','life-art-v51.css','life-art-v51.jpg'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE_NAME);
 const r=await fetch(SHELL,{cache:'reload'});
 if(!r.ok)throw new Error('App shell unavailable');
 await Promise.all(extras.filter(url=>url.includes('life-')).map(async url=>{const response=await fetch(url,{cache:'reload'});if(!response.ok)throw new Error('Study content unavailable');await c.put(url,response)}));
 await c.put(SHELL,r);
 await Promise.allSettled(extras.filter(url=>!url.includes('life-')).map(async url=>{const response=await fetch(url,{cache:'reload'});if(response.ok)await c.put(url,response)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 // Release probes must always reach the network, never a previously cached release.
 if(u.searchParams.has('check')){e.respondWith(fetch(r,{cache:'no-store'}));return}
 const shell=u.pathname===ROOT.pathname||u.pathname===new URL(SHELL).pathname;
 if(shell&&r.mode==='navigate'){
  e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);try{const response=await network(r);if(!response.ok)throw new Error('Server unavailable');try{await c.put(SHELL,response.clone())}catch(_){}return response}catch(_){return await c.match(SHELL)||new Response('Connect to the internet to open Bible Study for the first time.',{status:503,headers:{'Content-Type':'text/plain'}})}})());
 }else if(extras.includes(u.href)){
  e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);try{const response=await fetch(r);if(response.ok){try{await c.put(r,response.clone())}catch(_){}return response}}catch(_){}return await c.match(r)||new Response('',{status:503})})());
 }
});
