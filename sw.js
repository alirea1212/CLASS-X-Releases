/* Notification-only worker. No fetch interception, caches, tokens, polling or message storage. */
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick",event=>{
 if(event.notification.tag!=="nava-session")return;
 event.notification.close();
 event.waitUntil((async()=>{
 const scope=new URL(self.registration.scope);
 const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
 const existing=windows.find(client=>{const url=new URL(client.url);return url.origin===scope.origin&&url.pathname.startsWith(scope.pathname)});
 if(existing){await existing.focus();return}
 await self.clients.openWindow(scope.href);
 })());
});
