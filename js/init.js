/* تهيئة التخزين المحلي */

(function(){try{var k=localStorage.getItem('ahmed-studio-dash-v1')||null;}catch(e){}
 try{for(var i=0;i<localStorage.length;i++){var key=localStorage.key(i);var raw=localStorage.getItem(key);if(!raw||raw.indexOf('"agents"')<0)continue;var d=JSON.parse(raw);if(d&&d.v===1&&d.agents&&d.agents.length&&(d.agents.length<25||d.agents[0].name!=='كاتب السكربتات')){localStorage.removeItem(key);}}}catch(e){}
})();

