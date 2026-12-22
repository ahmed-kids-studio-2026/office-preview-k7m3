/* تخطيط وتنفيذ المهام — /run على الـWorker، بث مباشر */
window.OfficePlan=(function(){
  var API_RUN='https://office-agents.ahmed-y-mtcit.workers.dev/run';
  function run(text,session,say){
    return fetch(API_RUN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:text,session:session})})
     .then(function(r){
       if(!r.ok||!r.body)throw new Error('bad response');
       var rd=r.body.getReader(),dec=new TextDecoder(),buf='';
       function handle(line){
        if(!line.trim())return;
        var o;try{o=JSON.parse(line)}catch(e){return}
        if(o.type==='plan'){
         say('الخطة ('+o.steps.length+' خطوات): '+o.steps.map(function(x){return x.n+'. '+x.name}).join(' ← '));
        } else if(o.type==='step'){
         say('خطوة '+o.n+' — '+o.owner+':\n'+(o.reply||''));
        } else if(o.type==='error'){
         say('خطوة '+o.n+' ('+o.owner+') فشلت: '+o.error);
        } else if(o.type==='skip'){
         say('خطوة '+o.n+' ('+o.owner+') اتخطت — سقف الوقت');
        } else if(o.type==='final'){
         say('النتيجة النهائية:\n'+o.text);
        } else if(o.type==='summary'){
         say(o.summary);
        } else if(o.type==='fatal'){
         say('التشغيل وقف: '+o.error);
        }
       }
       function pump(){
        return rd.read().then(function(x){
         if(x.done){ if(buf.trim())handle(buf); return; }
         buf+=dec.decode(x.value,{stream:true});
         var parts=buf.split('\n'); buf=parts.pop();
         parts.forEach(handle);
         return pump();
        });
       }
       return pump();
     })
     .catch(function(){say('مش قادر أوصل للسيرفر دلوقتي.')});
  }
  return { run: run };
})();
