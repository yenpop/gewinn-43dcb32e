
async function iconPng(size){
  const c=new OffscreenCanvas(size,size),x=c.getContext("2d"),s=size/512;
  x.fillStyle="#0a1432";x.fillRect(0,0,size,size);
  x.strokeStyle="#ffd166";x.lineWidth=20*s;
  x.beginPath();x.arc(198*s,114*s,48*s,0,7);x.stroke();
  x.beginPath();x.arc(314*s,114*s,48*s,0,7);x.stroke();
  x.fillStyle="#f59e0b";x.fillRect(116*s,196*s,280*s,224*s);
  x.fillStyle="#dc2626";x.fillRect(96*s,150*s,320*s,66*s);
  x.fillStyle="#fff7cc";x.fillRect(236*s,150*s,40*s,270*s);x.fillRect(116*s,286*s,280*s,36*s);
  x.fillStyle="#ffd166";x.beginPath();x.arc(427*s,365*s,35*s,0,7);x.fill();
  const b=await c.convertToBlob({type:"image/png"});
  return new Response(b,{headers:{"Content-Type":"image/png"}});
}
/* 我來找好康 SW: network-first, never stale-gate */
const C="haokang-v10-20261227";
self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const _p=new URL(e.request.url).pathname;
  const _m=_p.match(/icon-(192|512)\.png$/)||_p.match(/apple-touch-icon\.png$/);
  if(_m){e.respondWith(iconPng(_m[1]?parseInt(_m[1]):180));return;}
  /* 快取鍵忽略 ?v= 等查詢參數：同一頁帶不同版本參數只存一份，不膨脹 */
  const _u=new URL(e.request.url);_u.search="";const _key=_u.toString();
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&_u.origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(_key,cp));}
    return r;
  }).catch(()=>caches.match(_key)));
});
