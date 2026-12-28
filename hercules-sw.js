const offlineCache='hercules-pages-observation-v1';
const unreadCache='hercules-pages-notices-v1';
const inboxCache='hercules-pages-notice-inbox-v1';
const offlinePage='/HERCULES/meeting-offline';
const unreadPath='/HERCULES/__hercules_unread__/';
const inboxPath='/HERCULES/__hercules_inbox__/';
const noticeId=/^[0-9a-f-]{36}$/;
let notificationWork=Promise.resolve();

const shellCache='hercules-pages-shell-v13';
const previousShellCache='hercules-pages-shell-v12';
const freshFor=30*1000;
const serveLocallyFor=24*60*60*1000;
const shellPaths=new Set(['','guide','calendar','members','procedures','inventory','space-quiz','records','photos','ikenbako','external-services','university','faq']
  .map(path=>'/HERCULES/'+(path?path+'/':'')));
const staticFiles=new Set(['/HERCULES/hercules-brand-symbol.webp','/HERCULES/hercules-brand-wordmark.webp','/HERCULES/quiz-exam20-20261202.json']);
const assetRequests=new Map();
const shellAge=response=>response?Date.now()-Number(response.headers.get('x-hercules-shell-saved')):Infinity;
function staticAsset(url){
  return url.origin===self.location.origin&&(
    (/^\/HERCULES\/(?:app|quiz-bank)\.js$/.test(url.pathname)&&/^\?v=[a-zA-Z0-9-]+$/.test(url.search))||
    (!url.search&&staticFiles.has(url.pathname)));
}
function cacheAsset(cache,request){
  const key=request.url;
  let load=assetRequests.get(key);
  if(!load){
    load=(async()=>{
      const hit=await cache.match(request);
      if(hit)return hit;
      let response;
      try{response=await fetch(request);}
      catch(error){
        const previous=await caches.match(request,{cacheName:previousShellCache});
        if(previous)return previous;
        throw error;
      }
      if(response.ok&&response.type==='basic')await cache.put(request,response.clone()).catch(()=>{});
      return response;
    })().finally(()=>assetRequests.delete(key));
    assetRequests.set(key,load);
  }
  return load.then(response=>response.clone());
}
async function saveShell(cache,url,response){
  if(!response?.ok||response.type!=='basic'||response.redirected||
     !response.headers.get('content-type')?.includes('text/html'))return;
  const copy=response.clone();
  const html=await copy.text();
  const path=html.match(/<script[^>]+src="(\/HERCULES\/app\.js\?v=[a-zA-Z0-9-]+)"/)?.[1];
  if(!path)return;
  const script=new URL(path,url);
  const ready=await cacheAsset(cache,new Request(script));
  if(!ready.ok)return;
  const headers=new Headers(copy.headers);
  for(const name of ['content-length','content-encoding'])headers.delete(name);
  headers.set('x-hercules-shell-saved',String(Date.now()));
  await cache.put(url,new Response(html,{status:200,headers}));
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const offline=await caches.open(offlineCache);
    await offline.add(new Request(offlinePage,{cache:'reload',credentials:'omit'}));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));

self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  if(staticAsset(url)){
    event.respondWith(caches.open(shellCache).then(cache=>cacheAsset(cache,request)).catch(()=>fetch(request)));
    return;
  }
  if(request.mode!=='navigate')return;
  if(url.pathname.replace(/\/$/,'')===offlinePage){
    event.respondWith(fetch(request).catch(async()=>{
      const offline=await caches.open(offlineCache);
      return (await offline.match(offlinePage))??Response.error();
    }));
    return;
  }
  if(!url.pathname.endsWith('/'))url.pathname+='/';
  if(!shellPaths.has(url.pathname)||[...url.searchParams.keys()].some(key=>key!=='notice'))return;
  url.search='';
  const reload=['reload','no-cache'].includes(request.cache);
  const cache=caches.open(shellCache);
  const saved=cache.then(storage=>storage.match(url.href)).catch(()=>null);
  const network=saved.then(hit=>!reload&&shellAge(hit)<freshFor?null:
    fetch(new Request(url.href,{cache:'no-cache',credentials:'omit'})).catch(()=>null));
  event.respondWith(saved.then(async hit=>{
    if(!reload&&shellAge(hit)<serveLocallyFor)return hit;
    const latest=await network;
    if(latest?.ok)return latest;
    if(hit)return hit;
    if(latest)return latest;
    const previous=await caches.match(url.href,{cacheName:previousShellCache}).catch(()=>null);
    if(previous)return previous;
    if(!['/HERCULES/','/HERCULES/guide/'].includes(url.pathname))return Response.error();
    const offline=await caches.open(offlineCache);
    return (await offline.match(offlinePage))??Response.error();
  }));
  event.waitUntil(network.then(async response=>{
    if(response?.ok)await saveShell(await cache,url.href,response);
  }).catch(()=>{}));
});

const noticeTypes={
  meeting:['観測会の情報が更新されました。','/HERCULES/?notice=meeting'],
  announcement:['システムのお知らせが更新されました。','/HERCULES/?notice=announcement'],
  inventory:['物品管理が更新されました。','/HERCULES/inventory'],
  members:['部員統計が更新されました。','/HERCULES/members'],
  records:['実績・記録が更新されました。','/HERCULES/records']
};
const isGeneralNotice=kind=>kind!=='announcement'&&Object.hasOwn(noticeTypes,kind);
const idFromRequest=request=>new URL(request.url).pathname.split('/').pop();
const isValidInboxRecord=item=>noticeId.test(item?.id)&&isGeneralNotice(item?.kind)&&Number.isFinite(item?.received);
async function unreadEntries(cache){
  return (await Promise.all((await cache.keys()).map(async request=>{
    const entry=await cache.match(request);
    return {id:idFromRequest(request),request,kind:entry?.headers.get('x-hercules-kind')??'',received:Number(entry?.headers.get('x-hercules-received'))};
  }))).filter(item=>noticeId.test(item.id)&&item.received>0);
}
async function saveInboxItem(history,item){
  if(isValidInboxRecord(item))await history.put(inboxPath+item.id,Response.json({id:item.id,kind:item.kind,received:item.received}));
}
async function listInbox(history,unread,kinds){
  const old=unread.filter(isValidInboxRecord);
  const unreadIds=new Set(old.map(item=>item.id));
  const existing=await Promise.all((await history.keys()).map(async request=>{
    const item=await (await history.match(request))?.json().catch(()=>null);
    return {request,item};
  }));
  const known=new Set(existing.map(x=>x.item?.id));
  // Builds before the inbox stored unread metadata only. Backfill just those records.
  for(const item of old){
    if(known.has(item.id))continue;
    await saveInboxItem(history,item);
    existing.push({request:inboxPath+item.id,item});
  }
  const newest=existing.filter(x=>isValidInboxRecord(x.item)).sort((a,b)=>b.item.received-a.item.received);
  const cutoff=Date.now()-90*86400000;
  const kept=newest.filter(x=>x.item.received>=cutoff).slice(0,120);
  const keepIds=new Set(kept.map(x=>x.item.id));
  await Promise.all(existing.filter(x=>!keepIds.has(x.item?.id)).map(x=>history.delete(x.request)));
  return kept.filter(({item})=>!kinds||kinds.has(item.kind)).map(({item})=>({
    id:item.id,kind:item.kind,received:item.received,body:noticeTypes[item.kind][0],unread:unreadIds.has(item.id)
  }));
}
function updateUnread(work){
  const next=notificationWork.then(async()=>{
    const cache=await caches.open(unreadCache);
    const extra=await work(cache);
    const count=(await cache.keys()).length;
    try{
      if(count&&self.navigator.setAppBadge)await self.navigator.setAppBadge(count);
      if(!count&&self.navigator.clearAppBadge)await self.navigator.clearAppBadge();
    }catch{
      // Icon badges depend on the operating system and the user's settings.
    }
    return {count,...extra};
  });
  notificationWork=next.catch(()=>{});
  return next;
}
self.addEventListener('push',event=>{
  let payload;
  try{payload=event.data?.json();}catch{}
  if(payload?.kind==='chat')return;
  const id=noticeId.test(payload?.id)?payload.id:crypto.randomUUID();
  const kind=Object.hasOwn(noticeTypes,payload?.kind)?payload.kind:'announcement';
  const [fallback,url]=noticeTypes[kind];
  const body=payload?.kind==='announcement'&&typeof payload.message==='string'&&payload.message.trim()?payload.message:fallback;
  const received=Date.now();
  event.waitUntil((async()=>{
    await self.registration.showNotification('ヘラクレス',{
      body,icon:'/HERCULES/hercules-192.png',tag:id,data:{url}
    });
    await updateUnread(async cache=>{
      await cache.put(unreadPath+id,new Response('',{headers:{'x-hercules-received':String(received),'x-hercules-kind':kind}}));
      if(isGeneralNotice(kind))try{
        const history=await caches.open(inboxCache);
        await saveInboxItem(history,{id,kind,received});
        if((await history.keys()).length>120)await listInbox(history,await unreadEntries(cache));
      }catch{/* A history storage failure must not change push delivery or app badges. */}
    });
    for(const client of await self.clients.matchAll({type:'window'}))client.postMessage?.({type:'hercules-notice-arrived'});
  })());
});
self.addEventListener('message',event=>{
  const {type}=event.data??{};
  if(!['list-notices','view-notices','read-notices','count-notices'].includes(type))return;
  const port=event.ports[0];
  if(!port)return;
  const from=event.source?.url;
  if(from){const url=new URL(from);if(url.origin!==self.location.origin||!url.pathname.startsWith('/HERCULES/'))return;}
  const kinds=Array.isArray(event.data.kinds)?new Set(event.data.kinds.filter(isGeneralNotice)):undefined;
  event.waitUntil(updateUnread(async cache=>{
    let unread=await unreadEntries(cache), entries;
    if(type==='list-notices')entries=await listInbox(await caches.open(inboxCache),unread,kinds);
    if(type==='read-notices'){
      const readBefore=Number(event.data.readBefore), kind=event.data.kind;
      if(Number.isFinite(readBefore)){
        const viewed=unread.filter(item=>(!kind||item.kind===kind)&&item.received<=readBefore);
        const general=viewed.filter(isValidInboxRecord);
        if(general.length)try{
          const history=await caches.open(inboxCache);
          for(const item of general)await saveInboxItem(history,item);
        }catch{}
        await Promise.all(viewed.map(item=>cache.delete(item.request)));
        unread=await unreadEntries(cache);
      }
    }
    if(type==='view-notices'){
      const ids=new Set(Array.isArray(event.data.ids)?event.data.ids.filter(id=>typeof id==='string'&&noticeId.test(id)).slice(0,120):[]);
      await Promise.all(unread.filter(item=>ids.has(item.id)&&isGeneralNotice(item.kind)&&(!kinds||kinds.has(item.kind))).map(item=>cache.delete(item.request)));
      unread=await unreadEntries(cache);
    }
    const generalCount=unread.filter(item=>isGeneralNotice(item.kind)&&(!kinds||kinds.has(item.kind))).length;
    return {...(entries?{entries}:{}),generalCount};
  }).then(result=>port.postMessage(result),()=>port.postMessage({error:true})));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const url=new URL(event.notification.data?.url || '/HERCULES/?notice=meeting',self.location.origin).href;
    const windows=await self.clients.matchAll({type:'window'});
    const existing=windows.find(client=>client.url===url);
    if(existing){await existing.navigate(url);await existing.focus();}
    else await self.clients.openWindow(url);
  })());
});
