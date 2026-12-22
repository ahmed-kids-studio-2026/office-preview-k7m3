/* الشات */

(function(){
 var BOT='Ayghabourbot';
 var AGENTS=window.STUDIO_AGENTS;
 function clean(){
  ['.banner','.simchip','#btnSim'].forEach(function(sel){
   [].slice.call(document.querySelectorAll(sel)).forEach(function(e){e.remove()});
  });
  [].slice.call(document.querySelectorAll('.card')).forEach(function(c){
   var t=c.textContent||'';
   if(t.indexOf('وضع المحاكاة')>=0&&t.length<400)c.remove();
  });
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),tn;
  while((tn=w.nextNode())){
   var t=tn.nodeValue;
   if(!t)continue;
   if(t.indexOf('محاكاة')>=0){
    tn.nodeValue=t.replace(/\s*\(محاكاة\)/g,'').replace(/محاكاة/g,'');
   }
   if(t.indexOf('النظام يعمل الآن')>=0)tn.nodeValue='الوكلاء الحقيقيون';
  }
  [].slice.call(document.querySelectorAll('.card,aside>div,aside>section')).forEach(function(e){
   var t=(e.textContent||'').trim();
   if(t.indexOf('وضع المحاكاة')>=0&&t.length<400)e.style.display='none';
  });
  var cands=[].slice.call(document.querySelectorAll('*')).filter(function(e){
   var t=(e.textContent||'').trim();
   return t.indexOf('وضع المحاكاة')>=0&&t.length<300;
  }).sort(function(a,b){return a.textContent.length-b.textContent.length});
  if(cands.length){
   var el=cands[0];
   while(el&&el.parentElement&&el.parentElement!==document.body&&el.getBoundingClientRect().height<220)el=el.parentElement;
   if(el)el.style.display='none';
  }
  [].slice.call(document.querySelectorAll('.tag')).forEach(function(e){if(e.textContent.trim()==='محاكاة')e.remove()});
 }
 function chatUI(){
  if(document.getElementById('chatFab'))return;
  var css=document.createElement('style');
  css.textContent='#chatFab{position:fixed;inset-inline-start:18px;bottom:18px;z-index:9998;background:linear-gradient(135deg,#ff7a59,#ff9f6b);color:#fff;border:0;border-radius:999px;padding:12px 18px;font:800 13px/1 system-ui;box-shadow:0 10px 24px rgba(255,122,89,.35);cursor:pointer}'+
   '#chatWrap{position:fixed;inset:0;z-index:9999;background:rgba(6,10,18,.62);display:none;align-items:flex-end;justify-content:flex-start;padding:18px}'+
   '#chatWrap.on{display:flex}'+
   '#chatBox{width:min(420px,94vw);max-height:78vh;background:#101827;border:1px solid #24344a;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;font-family:system-ui;direction:rtl}'+
   '#chatHead{padding:12px 14px;border-bottom:1px solid #22303f;color:#e8eef7;font-weight:800;font-size:14px;display:flex;align-items:center;gap:8px}'+
   '#chatTabs{display:flex;gap:6px;padding:10px 12px;flex-wrap:wrap}'+
   '.chatTab{background:#16202f;border:1px solid #26364a;color:#b9c7d8;border-radius:999px;padding:6px 12px;font:700 12px system-ui;cursor:pointer}'+
   '.chatTab.on{background:#ff7a59;border-color:#ff7a59;color:#fff}'+
   '#chatNote{padding:0 14px 8px;color:#8fa3bb;font-size:11.5px;line-height:1.6}'+
   '#chatLog{flex:1;overflow:auto;padding:6px 14px;display:flex;flex-direction:column;gap:8px;min-height:60px}'+
   '.msg{max-width:86%;padding:8px 11px;border-radius:12px;font-size:12.5px;line-height:1.6}'+
   '.msg.me{align-self:flex-start;background:#1d2a3c;color:#e8eef7}'+
   '.msg.sys{align-self:center;background:transparent;color:#7f93ab;font-size:11px}'+
   '#chatRow{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #22303f}'+
   '#chatInput{flex:1;background:#0c1420;border:1px solid #24344a;border-radius:10px;color:#e8eef7;padding:10px;font:400 13px system-ui;resize:none;height:44px}'+
   '#chatSend{background:#ff7a59;border:0;border-radius:10px;color:#fff;font:800 13px system-ui;padding:0 16px;cursor:pointer}'+
   '#chatClose{background:transparent;border:0;color:#8fa3bb;font-size:18px;cursor:pointer;margin-inline-start:auto}';
  document.head.appendChild(css);
  var fab=document.createElement('button');fab.id='chatFab';fab.textContent='كلّم الوكلاء';document.body.appendChild(fab);
  var wrap=document.createElement('div');wrap.id='chatWrap';
  wrap.innerHTML='<div id="chatBox"><div id="chatHead">شات الوكيل<button id="chatClose">×</button></div>'+
   '<div id="chatTabs"></div><div id="chatNote"></div><div id="chatLog"></div>'+
   '<div id="chatRow"><input type="file" id="chatFile" accept="image/*" style="display:none"><button id="chatPic" title="ابعت صورة للاستوديو" style="background:#16202f;border:1px solid #26364a;border-radius:10px;color:#b9c7d8;font:800 15px system-ui;padding:0 12px;cursor:pointer">صورة</button><textarea id="chatInput" placeholder="اكتب اللي عايزه…"></textarea><button id="chatSend">إرسال</button></div></div>';
  document.body.appendChild(wrap);
  var cur=AGENTS[0].id;
  var DEPTS=[['design','الاستوديو'],['review','التدقيق'],['dev','البرمجة'],['manager','الإدارة'],['marketing','التسويق'],['production','الحسابات']];
  var NOTES={
   working:'شغال بكود فعلي — بيرد ويشتغل على نوع شغله.',
   available:'دوره محدد وبيرد على المشاكل، لكن مفيش عنده أدوات تنفيذ لسه.',
   meeting:'دور إداري — بيرد ويقيّم، مش بينفذ.'
  };
  var curDept=AGENTS[0].dept;
  var taskMode=false;
  function render(){
   var list=AGENTS.filter(function(x){return x.dept===curDept});
   if(!list.length)curDept=AGENTS[0].dept, list=AGENTS.filter(function(x){return x.dept===curDept});
   if(!list.filter(function(x){return x.id===cur}).length)cur=AGENTS[0].id;
   var a=AGENTS.filter(function(x){return x.id===cur})[0];
   var taskTab='<button class="chatTab tk '+(taskMode?'on':'')+'" data-tk="1">ابعت تاسك</button><div style="flex-basis:100%;height:0"></div>';
   if(taskMode){
    document.getElementById('chatTabs').innerHTML=taskTab;
    document.getElementById('chatNote').innerHTML='<b>ابعت تاسك</b> — المدير العام بيستلمه ويحوّله للوكيل المناسب من الـ25، والوكيل بيرد بنفسه.';
    [].slice.call(document.querySelectorAll('.chatTab.tk')).forEach(function(b){b.onclick=function(){taskMode=false;render()}});
    return;
   }
   document.getElementById('chatTabs').innerHTML=taskTab+DEPTS.map(function(d){
    var n=AGENTS.filter(function(x){return x.dept===d[0]}).length;
    if(!n)return '';
    return '<button class="chatTab dept '+(d[0]===curDept?'on':'')+'" data-d="'+d[0]+'">'+d[1]+' ('+n+')</button>'}).join('')+
    '<div style="flex-basis:100%;height:0"></div>'+
    list.map(function(x){
     return '<button class="chatTab ag '+(x.id===cur?'on':'')+'" data-a="'+x.id+'">'+x.name+'</button>'}).join('');
   var truth=(a.id.indexOf('d')===0)?'بينفذ فعلاً: بيرد ويكتب commits حقيقية على ريبو اللوحة. تشغيل واختبار الكود مش تلقائي لسه.':
    (a.id.indexOf('b')===0)?'دور على الورق — بيرد ويخطط، مش بينفذ.':
    (a.id==='m1'||a.id==='m2')?'دور إداري — بيرد ويقيّم، مش بينفذ.':NOTES.working;
   if(a.id==='s7')truth='رد تخطيط وبرومبتات. الرندر الثقيل محتاج GPU مدفوع.';
   if(a.id==='r5')truth='بحث ويب حقيقي وفحص تراخيص.';
   document.getElementById('chatNote').innerHTML='<b>'+a.name+'</b> — '+a.role+'. '+truth;
   [].slice.call(document.querySelectorAll('.chatTab.tk')).forEach(function(b){b.onclick=function(){taskMode=true;render()}});
   [].slice.call(document.querySelectorAll('.chatTab.dept')).forEach(function(b){
    b.onclick=function(){curDept=b.dataset.d;var l=AGENTS.filter(function(x){return x.dept===curDept});if(l.length)cur=l[0].id;render()};
   });
   [].slice.call(document.querySelectorAll('.chatTab.ag')).forEach(function(b){
    b.onclick=function(){cur=b.dataset.a;render()};
   });
  }
  render();
  try{window.OfficeResults.mountResults()}catch(e){}
  fab.onclick=function(){wrap.classList.add('on');try{window.OfficeResults.mountResults()}catch(e){}document.getElementById('chatInput').focus()};
  document.getElementById('chatClose').onclick=function(){wrap.classList.remove('on')};
  wrap.onclick=function(e){if(e.target===wrap)wrap.classList.remove('on')};
    function mdFmt(t){
   var s=String(t==null?'':t);
   s=s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
   s=s.replace(/^\s*[-=_*]{3,}\s*$/gm,'');
   s=s.replace(/^\s*\|?[\s:\-|]{7,}\|?\s*$/gm,'');
   s=s.split('\n').map(function(l){
    if(/^\s*\|/.test(l)){
     var cells=l.replace(/^\s*\|/,'').replace(/\|\s*$/,'').split('|').map(function(c){return c.trim()}).filter(function(c){return c.length});
     if(cells.length) return cells.join(' · ');
     return '';
    }
    return l;
   }).join('\n');
   s=s.replace(/^\s*#{1,6}\s*(.+)$/gm,'<strong>$1</strong>');
   s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
   s=s.split('\n').map(function(l){
    if(/^\s*[-*•]\s+/.test(l)) return '<div class="li">• '+l.replace(/^\s*[-*•]\s+/,'')+'</div>';
    return l;
   }).join('\n');
   s=s.replace(/\n{3,}/g,'\n\n').trim();
   return s;
  }
  function addMsg(t,cls){var d=document.createElement('div');d.className='msg '+cls;d.innerHTML=mdFmt(t);var log=document.getElementById('chatLog');log.appendChild(d);
   var m=String(t||'').match(/https?:\/\/[^\s]+\.(html|png|jpe?g|webp)/i);
   if(m){var c=window.OfficeResults.resultCard({title:'نتيجة الوكيل',url:m[0]});if(c)log.appendChild(c)}
   log.scrollTop=log.scrollHeight}
  var SESSION=(function(){try{var k='office-session';var v=localStorage.getItem(k);if(!v){v='s'+Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem(k,v)}return v}catch(e){return 'anon'}})();
  var PLAN=null;
  function renderPlan(){
   var box=document.getElementById('planBox');
   if(!box){box=document.createElement('div');box.id='planBox';document.getElementById('chatLog').appendChild(box)}
   box.innerHTML='';
   var h=document.createElement('div');h.className='msg sys';
   h.textContent='خطة المدير العام ('+PLAN.steps.length+' خطوات) — راجعها وعدّل اللي تحبه قبل التشغيل:';
   box.appendChild(h);
   PLAN.steps.forEach(function(st){
    var row=document.createElement('div');row.className='msg sys';
    row.style.textAlign='right';row.style.background='#0c1420';row.style.border='1px solid #24344a';row.style.borderRadius='10px';row.style.padding='8px';row.style.alignSelf='stretch';row.style.maxWidth='100%';
    var head=document.createElement('div');
    head.innerHTML='<b>'+st.n+'. '+st.name+'</b> — '+(st.tool?'تنفيذ':'رد/مقترح')+' <span style="color:#7f93ab">('+st.out+')</span>';
    row.appendChild(head);
    var ta=document.createElement('textarea');ta.value=st.title;ta.rows=2;
    ta.style.cssText='width:100%;margin-top:6px;background:#101827;color:#e8eef7;border:1px solid #24344a;border-radius:8px;font:12px system-ui;padding:6px';
    row.appendChild(ta);
    var btn=document.createElement('button');btn.textContent='شغّل';btn.className='chatTab';btn.style.marginTop='6px';
    var prevDone = st.n===1 || !!PLAN.outs[st.n-1];
    btn.disabled=!prevDone || !!PLAN.outs[st.n];
    if(PLAN.outs[st.n])btn.textContent='تم';
    btn.onclick=function(){runStep(st,ta.value,btn,row)};
    row.appendChild(btn);
    var out=document.createElement('div');out.className='out';
    out.style.cssText='margin-top:6px;color:#cfe0f2;font-size:12px;white-space:pre-wrap';
    if(PLAN.outs[st.n])out.textContent=PLAN.outs[st.n].reply+(PLAN.outs[st.n].commit?'\n'+PLAN.outs[st.n].commit:'');
    row.appendChild(out);
    box.appendChild(row);
   });
   var log=document.getElementById('chatLog');log.scrollTop=log.scrollHeight;
  }
  function runStep(st,text,btn,row){
   btn.disabled=true;btn.textContent='بيشتغل…';
   fetch('https://office-agents.ahmed-y-mtcit.workers.dev/step',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:PLAN.id,n:st.n,text:text,task:PLAN.task,session:SESSION})})
    .then(function(r){return r.json()})
    .then(function(j){
     if(j&&j.reply){PLAN.outs[st.n]={reply:j.reply,commit:j.commit};renderPlan()}
     else{btn.disabled=false;btn.textContent='شغّل';row.querySelector('.out').textContent='مقدرتش أشغّل الخطوة دي دلوقتي.'}
    })
    .catch(function(){btn.disabled=false;btn.textContent='شغّل'});
  }
  document.getElementById('chatPic').onclick=function(){document.getElementById('chatFile').click()};
  document.getElementById('chatFile').onchange=function(){
   var f=this.files&&this.files[0];if(!f)return;
   var box=document.getElementById('chatBox');
   if(f.size>1000000){addMsg('الصورة كبيرة — الحد 1 ميجا. صغّرها وجرب تاني.','sys');this.value='';return}
   var a=AGENTS.filter(function(x){return x.id===cur})[0];
   addMsg('صورة: '+f.name,'me');
   addMsg('بيبعت الصورة للاستوديو…','sys');
   var fr=new FileReader();
   fr.onload=function(){
    fetch('https://office-agents.ahmed-y-mtcit.workers.dev/upload',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({agent:a.id,text:(document.getElementById('chatInput').value||'').trim(),image:fr.result})})
     .then(function(r){return r.json()})
     .then(function(j){
       if(j&&j.reply){addMsg(j.reply,'sys');document.getElementById('chatInput').value=''}
       else if(j&&j.error==='too-big'){addMsg('الصورة كبيرة على التخزين.','sys')}
       else{addMsg('الاستوديو مقدرش يستقبل الصورة دلوقتي.','sys')}
     })
     .catch(function(){addMsg('مش قادر أوصل للسيرفر دلوقتي.','sys')});
   };
   fr.readAsDataURL(f);
   this.value='';
  };
  document.getElementById('chatSend').onclick=function(){
   var inp=document.getElementById('chatInput');var txt=(inp.value||'').trim();if(!txt)return;
   var a=AGENTS.filter(function(x){return x.id===cur})[0];
   addMsg(txt,'me');inp.value='';
   var api=window.CHAT_API||'https://office-agents.ahmed-y-mtcit.workers.dev/chat';
   if(taskMode){
    addMsg('المدير العام بيخطط وبيشغّل الخطوات لوحده…','sys');
    window.OfficePlan.run(txt,SESSION,function(t){addMsg(t,'sys')});
    return;
   }
   if(api){
    addMsg('بيبعت للوكيل…','sys');
    fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({agent:a.id,text:txt,session:SESSION})})
     .then(function(r){return r.json()}).then(function(j){addMsg((j&&j.reply)||'تم الاستلام.','sys')})
     .catch(function(){addMsg('مش قادر أوصل للسيرفر دلوقتي.','sys')});
   }else{
    addMsg('الشات لسه مش موصول بسيرفر. هيفتح تليجرام على البوت دلوقتي — الرسالة هناك بتوصل للوكيل فعلاً.','sys');
    setTimeout(function(){window.open('https://t.me/'+BOT+'?start='+a.id,'_blank')},600);
   }
  };
 }
 var tries=0;
 function boot(){
  tries++;
  try{clean()}catch(e){}
  try{chatUI()}catch(e){}
  if(tries<6)setTimeout(boot,700);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){boot()});else boot();
})();

