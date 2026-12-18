const APP="WSMH 여우회";
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let p={};try{p=e.data.json()}catch{};e.waitUntil(self.registration.showNotification(APP,{body:p.kind==='chat'?'새 채팅 메시지가 도착했어요.':p.reply?'내 댓글에 새 답글이 달렸어요.':'새 댓글이 달렸어요.',icon:'icon-192.png',data:{kind:p.kind,target:p.target},tag:'club-'+(p.kind||'notice')+'-'+(p.id||Date.now())}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./',self.registration.scope);const d=e.notification.data||{};u.searchParams.set('push',d.kind||'chat');if(d.target)u.searchParams.set('target',d.target);e.waitUntil(self.clients.openWindow(u.href));});