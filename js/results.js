/* عرض نتائج الوكلاء داخل اللوحة — سكربت عادي */
window.OfficeResults=(function(){
  function esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var PREVIEW_BASE='https://ahmed-kids-studio-2026.github.io/office-preview-k7m3/';
  function previewUrl(u){
   try{
    var abs=new URL(String(u||''),location.href).href;
    if(abs.indexOf(PREVIEW_BASE)!==0) return '';
    if(abs.indexOf('..')>=0) return '';
    return abs;
   }catch(e){ return ''; }
  }
  function resultCard(it){
   var pu=previewUrl(it&&it.url);
   if(!pu) return null;
   var w=document.createElement('div');
   w.style.cssText='margin:8px 0;border:1px solid #24344a;border-radius:12px;overflow:hidden;background:#0c1420';
   var u=pu;
   var head=document.createElement('div');
   head.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;font-size:12px;color:#cfe0f2';
   head.innerHTML='<span>'+esc(it.title||'نتيجة')+'</span>';
   var a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.textContent='افتح بالكامل ↗';
   a.style.cssText='color:#7dd3fc;font-size:11px;text-decoration:none;white-space:nowrap';
   head.appendChild(a);w.appendChild(head);
   if(/\.(png|jpe?g|webp|gif)$/i.test(u)){
    var img=document.createElement('img');img.src=u;img.style.cssText='width:100%;display:block';w.appendChild(img);
   } else {
    var box=document.createElement('div');
    box.style.cssText='width:100%;height:300px;overflow:hidden;position:relative;background:#0b1220';
    var f=document.createElement('iframe');f.src=u;f.loading='lazy';
    f.style.cssText='width:200%;height:600px;border:0;transform:scale(.5);transform-origin:top right;position:absolute;top:0;right:0';
    box.appendChild(f);w.appendChild(box);
   }
   return w;
  }
  function mountResults(){
   var log=document.getElementById('chatLog');if(!log||document.getElementById('resBox'))return;
   var box=document.createElement('div');box.id='resBox';
   box.style.cssText='padding:8px;border-bottom:1px solid #22303f;max-height:62vh;overflow:auto';
   var h=document.createElement('div');
   h.style.cssText='font-size:11px;color:#7f93ab;margin:2px 0 8px';
   h.textContent='آخر نتائج الوكلاء — بتتعرض هنا جوه اللوحة مش لينكات برة';
   box.appendChild(h);
   log.parentNode.insertBefore(box,log);
   fetch('results.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
    (j.items||[]).slice(0,3).forEach(function(it){var c=resultCard(it);if(c)box.appendChild(c)});
   }).catch(function(){});
  }

  return { previewUrl: previewUrl, resultCard: resultCard, mountResults: mountResults };
})();
