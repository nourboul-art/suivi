var C="suivi-v10",F=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./maskable-512.png","./apple-touch-icon.png"];
function p2(n){return(n<10?"0":"")+n}
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C&&x!="suivi-cfg"}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).catch(function(){return caches.match("./index.html")})}))});
self.addEventListener("message",function(e){var d=e.data;if(!d||d.type!="cfg")return;
 e.waitUntil(caches.open("suivi-cfg").then(function(c){return c.match("cfg").then(function(r){return r?r.json():{}}).then(function(old){return c.put("cfg",new Response(JSON.stringify(Object.assign({},old,d))))})}))});
function daily(){return caches.open("suivi-cfg").then(function(c){return c.match("cfg").then(function(r){return r?r.json():null}).then(function(cfg){
 if(!cfg||!cfg.notif||!cfg.n)return;var d=new Date(),hm=p2(d.getHours())+":"+p2(d.getMinutes()),td=d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());
 if(hm<cfg.rtime||cfg.last==td)return;cfg.last=td;var ar=cfg.lang=="ar";
 return self.registration.showNotification(ar?"تذكير الدراسة":"Rappel d'étude",{body:ar?"تبقّى لك "+cfg.n+" مهمة اليوم ("+cfg.h+").":"Il te reste "+cfg.n+" tâche(s) aujourd'hui ("+cfg.h+").",icon:"icon-192.png",badge:"icon-192.png",tag:"suivi"}).then(function(){return c.put("cfg",new Response(JSON.stringify(cfg)))})})})}
self.addEventListener("periodicsync",function(e){if(e.tag=="daily")e.waitUntil(daily())});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(function(l){if(l.length)return l[0].focus();return clients.openWindow("./")}))});
