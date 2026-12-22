/* روابط الاجتماعات على اللوحة */

(function(){
  var API='https://office-agents.ahmed-y-mtcit.workers.dev';
  var TZ='Asia/Muscat';
  function esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function dt(ms){try{return new Date(ms).toLocaleString('ar-EG',{timeZone:TZ,dateStyle:'medium',timeStyle:'short'})}catch(e){return ''}}
  var ST={draft:['#fcd34d','مستنية موافقة'],approved:['#7dd3fc','معتمد'],running:['#c4b5fd','جاري التنفيذ'],executed:['#6ee7b7','اتنفذ'],rejected:['#fca5a5','مرفوض']};
  function load(){
    var el=document.getElementById('realMeets'); if(!el) return;
    var key=''; try{ key=localStorage.getItem('office_key')||''; }catch(e){}
    var h={}; if(key) h['x-internal-key']=key;
    fetch(API+'/meetings',{cache:'no-store',headers:h}).then(function(r){ if(r.status===403) return {locked:true}; return r.json() }).then(function(d){
      if(d&&d.locked){el.innerHTML='<div style="color:#b9aee6">محاضر الاجتماعات محمية. <a href="./meetings.html" style="color:#7dd3fc">افتح صفحة الاجتماعات</a></div>';return}
      var ms=(d&&d.meetings)||[];
      if(!ms.length){el.innerHTML='<div style="color:#b9aee6">مفيش اجتماعات حقيقية مسجلة لسه.</div>';return}
      el.innerHTML=ms.map(function(m){
        var st=ST[m.status]||['#94a3b8',m.status||''];
        return '<div class="card" style="margin-bottom:8px"><b>'+esc(m.topic||'اجتماع')+'</b> <span class="tag" style="background:'+st[0]+'22;color:'+st[0]+'">'+esc(st[1])+'</span>'+
          '<br><small style="color:#b9aee6">'+esc(dt(m.ts))+' · '+m.turns+' مداخلة · '+m.decisions+' قرار · تنفيذ '+m.done+'/'+m.steps+'</small>'+
          '<br><a href="./meetings.html?id='+encodeURIComponent(m.id)+'" style="color:#7dd3fc;font-size:13px">افتح الاجتماع بالتفصيل ↗</a></div>';
      }).join('');
    }).catch(function(){ el.innerHTML='<div style="color:#b9aee6">تعذر تحميل الاجتماعات دلوقتي.</div>'; });
  }
  window.addEventListener('load',load);
  document.addEventListener('click',function(e){
    var t=e.target; while(t&&t!==document){ if(t.getAttribute&&t.getAttribute('data-view')==='meetings'){ load(); break; } t=t.parentNode; }
  },true);
})();

