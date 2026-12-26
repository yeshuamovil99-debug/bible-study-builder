'use strict';
const CACHE_NAME='bible-study-app-shell-v61';
const ROOT=new URL('./',self.location.href);
const SHELL=new URL('index.html',ROOT).href;
const required=['app-core-v61.js','usability-v61.css','word-study-v601.js','word-study-v601.css','study-v6-data.js','study-v6.css','life-studies-v51.js','life-art-v51.css','life-art-v51.jpg','edition-art-v5.css','manifest.webmanifest','app-192.png','app-512.png'].map(x=>new URL(x,ROOT).href);
const optional=['Icon-180.PNG','yahweh-hebrew.png'].map(x=>new URL(x,ROOT).href);
async function network(request,ms=7000){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms);try{return await fetch(request,{cache:'no-store',signal:ctl.signal})}finally{clearTimeout(t)}}
async function isRelease(response){return (await response.clone().text()).includes('name="bible-study-version" content="6.1.0"')}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE_NAME),r=await network(SHELL);
 if(!r.ok||!(await isRelease(r)))throw new Error('Expected app release is not available yet');
 await Promise.all(required.map(async url=>{const response=await network(url);if(!response.ok)throw new Error('Required app content is unavailable');await c.put(url,response)}));
 await c.put(SHELL,r);
 await Promise.allSettled(optional.map(async url=>{const response=await network(url);if(response.ok)await c.put(url,response)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 if(u.searchParams.has('check')){e.respondWith(fetch(r,{cache:'no-store'}));return}
 const shell=u.pathname===ROOT.pathname||u.pathname===new URL(SHELL).pathname;
 if(shell&&r.mode==='navigate'){
  e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);try{const response=await network(r);if(!response.ok)throw new Error('Server unavailable');if(await isRelease(response)){try{await c.put(SHELL,response.clone())}catch(_){}}return response}catch(_){return await c.match(SHELL)||new Response('Connect to the internet to open Bible Study for the first time.',{status:503,headers:{'Content-Type':'text/plain'}})}})());
 }else if(required.includes(u.href)||optional.includes(u.href)){
  e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);const cached=await c.match(r);if(cached)return cached;try{const response=await network(r);if(response.ok){try{await c.put(r,response.clone())}catch(_){}return response}}catch(_){}return new Response('',{status:503})})());
 }
});
