/* محرك الشركة: الأقسام والحضور */


const R=[
{id:'text',n:'النص والمراجعة',c:'#a855f7'},
{id:'vis',n:'الصورة والحركة',c:'#ec4899'},
{id:'aud',n:'الصوت',c:'#22c55e'},
{id:'hr',n:'الموارد البشرية',c:'#eab308'},
{id:'qa',n:'التجميع والجودة',c:'#3b82f6'},
{id:'send',n:'الإرسال',c:'#f97316'}];
const colX=[326,167,8],rowY=[66,154];
const RR={text:{x:colX[0],y:rowY[0]},vis:{x:colX[1],y:rowY[0]},aud:{x:colX[2],y:rowY[0]},qa:{x:colX[0],y:rowY[1]},send:{x:colX[1],y:rowY[1]},hr:{x:colX[2],y:rowY[1]}};
const RW=146,RH=80,H=244;
// roles: id used in events.json "role"
const E=[
{id:'director',n:'المخرج',r:'dir',hair:'#3b2314',col:'#ffcb2f',d:'بيوزع المهام ويتابع المراحل.'},
{id:'writer',n:'الكاتب',r:'text',hair:'#222',col:'#a855f7',d:'بيكتب العنوان والخطة والمشاهد والنص المشكول.'},
{id:'proofreader',n:'المراجع اللغوي',r:'text',hair:'#6b3b1a',col:'#a855f7',d:'بيراجع الإملاء والتشكيل والحروف المكررة.'},
{id:'image',n:'رسام المشاهد',r:'vis',hair:'#7a4a21',col:'#ec4899',d:'بيرسم خلفيات وشخصيات المشاهد.'},
{id:'animation',n:'المحرّك',r:'vis',hair:'#222',col:'#ec4899',d:'بيحرك الشخصيات ويعمل مقاطع المشاهد.'},
{id:'voice',n:'المعلّق الصوتي',r:'aud',hair:'#2b1b12',col:'#22c55e',d:'بيحوّل النص لصوت.'},
{id:'assembly',n:'المونتير',r:'qa',hair:'#4a2c17',col:'#3b82f6',d:'بيجمع المشاهد والترجمة والصوت في فيديو.'},
{id:'qa',n:'مراجع الجودة',r:'qa',hair:'#222',col:'#3b82f6',d:'بيراجع الصوت والصورة والتشكيل قبل العرض عليك.'},
{id:'sender',n:'المرسل',r:'send',hair:'#5a3a1a',col:'#f97316',d:'بيجهز الملف للإرسال. مش بيبعت إلا بعد موافقتك.'},
{id:'hr',n:'الموارد البشرية',r:'hr',hair:'#4a2c17',col:'#eab308',d:'بيقيّم الموظفين: الرفض والأخطاء والوقت وإعادة الشغل، وبيسجل التحذيرات.'}
];
const ST={run:'شغال',wait:'مستني موافقة',done:'خلّص',err:'رُفض/خطأ',idle:'واقف'};
const STC={run:'#4ade80',wait:'#ffcb2f',done:'#60a5fa',err:'#f87171',idle:'#a3a3a3'};
const cnt={};
E.forEach(e=>{
 if(e.r==='dir'){e.dx=240;e.dy=34}
 else{const k=cnt[e.r]=(cnt[e.r]||0);cnt[e.r]++;const r=RR[e.r];e.dx=r.x+(RW/2)+(k?-34:34);e.dy=r.y+46}
 e.x=e.dx;e.y=e.dy;e.st='idle';e.cur=null;
});
const cv=document.getElementById('cv'),g=cv.getContext('2d'),stage=document.getElementById('stage');
let speed=1,sel=null,selRoom=null,time=0,LOG={events:[]},srcName='events.json',stale=false,loaded=false;
R.forEach(r=>{const el=document.createElement('div');el.className='lbl';const p=RR[r.id];el.style.right=((480-(p.x+RW-6))/480*100)+'%';el.style.top=((p.y+3)/H*100)+'%';el.textContent=r.n;stage.appendChild(el)});
{const el=document.createElement('div');el.className='lbl';el.style.right=(10/480*100)+'%';el.style.top=(10/H*100)+'%';el.textContent='غرفة المخرج';stage.appendChild(el)}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function floor(x,y,w,h,a,b){for(let i=0;i<w;i+=8)for(let j=0;j<h;j+=8)rect(x+i,y+j,8,8,((i+j)/8)%2?a:b)}
function drawRoom(r){const p=RR[r.id];floor(p.x,p.y,RW,RH,'#2a2150','#322759');
 rect(p.x,p.y,RW,16,r.c);rect(p.x,p.y+16,RW,2,'#00000055');g.strokeStyle='#0d0a1f';g.lineWidth=2;g.strokeRect(p.x+1,p.y+1,RW-2,RH-2);
 rect(p.x+8,p.y+RH-14,8,10,'#16a34a');rect(p.x+10,p.y+RH-8,4,6,'#92400e')}
function desk(x,y,on,blink){rect(x-14,y+14,28,7,'#92400e');rect(x-14,y+21,3,5,'#6b2f0a');rect(x+11,y+21,3,5,'#6b2f0a');
 rect(x-6,y+6,12,9,'#111');rect(x-5,y+7,10,6,on?(blink?'#7dd3fc':'#38bdf8'):'#334155');rect(x-1,y+15,2,2,'#111')}
function person(e){const x=Math.round(e.x),y=Math.round(e.y);
 rect(x-4,y-14,9,4,e.hair);rect(x-4,y-11,9,7,'#f2c9a0');rect(x-2,y-9,1,1,'#222');rect(x+2,y-9,1,1,'#222');
 rect(x-5,y-4,11,8,e.col);rect(x-4,y+4,3,5,'#1e1b4b');rect(x+1,y+4,3,5,'#1e1b4b');
 if(e.st==='run'&&Math.floor(time*6)%2)rect(x-6,y-1,2,2,'#f2c9a0');
 rect(x-2,y-19,5,4,STC[e.st]);rect(x-2,y-19,5,1,'#fff6')}
function draw(){
 rect(0,0,480,H,'#14102a');
 floor(8,8,462,50,'#2a2150','#322759');rect(8,8,462,12,'#ffcb2f');g.strokeStyle='#0d0a1f';g.lineWidth=2;g.strokeRect(9,9,460,48);
 R.forEach(drawRoom);
 E.forEach(e=>desk(e.dx,e.dy,e.st==='run',Math.floor(time*3)%2));
 [...E].sort((a,b)=>a.y-b.y).forEach(e=>{
  if(e===sel){g.strokeStyle='#ffcb2f';g.lineWidth=1.5;g.strokeRect(Math.round(e.x)-8,Math.round(e.y)-21,17,32)}
  person(e)});
 if(selRoom){const d=selRoom==='dir';const p=d?{x:8,y:8}:RR[selRoom];g.strokeStyle='#ffcb2f';g.lineWidth=2;g.strokeRect(p.x+1,p.y+1,(d?462:RW)-2,(d?50:RH)-2)}}
let last=performance.now();
function loop(n){const dt=Math.min(.1,(n-last)/1000);last=n;time+=dt*speed;draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
// ---- real events ----
const ts=t=>t?new Date(t).getTime():NaN;
const fmt=t=>t?new Date(t).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'';
const dur=ms=>ms<60000?Math.round(ms/1000)+' ث':Math.round(ms/60000)+' د';
function stOf(ev){if(!ev)return 'idle';if(ev.status==='running')return 'run';if(ev.status==='waiting_approval')return 'wait';if(ev.status==='done')return 'done';if(ev.status==='rejected'||ev.status==='error')return 'err';return 'idle'}
function stats(role){const l=LOG.events.filter(e=>e.role===role);const fin=l.filter(e=>e.end&&e.start);
 const rej=l.filter(e=>e.status==='rejected'||(e.reviewer&&(e.reviewer.verdict==='rejected'||e.reviewer.verdict==='needs_rework'))).length;
 return{n:l.length,rej,err:l.filter(e=>e.status==='error').length,rework:l.filter(e=>e.rework_of).length,avg:fin.length?fin.reduce((a,e)=>a+(ts(e.end)-ts(e.start)),0)/fin.length:null,warn:l.filter(e=>e.hr_note).map(e=>e.hr_note)}}
function apply(){
 E.forEach(e=>{const l=LOG.events.filter(x=>x.role===e.id);
  const run=l.filter(x=>x.status==='running'&&!x.end).pop();
  const last=l.slice().sort((a,b)=>ts(a.end||a.start)-ts(b.end||b.start)).pop();
  e.cur=run||last||null;
  e.st=stale&&run?'idle':(run?'run':(last&&last.status==='waiting_approval'?'wait':'idle'));
  // idle after finishing: stand idle, but keep last result visible in details
  e.last=last||null});
 render();if(sel)showE(sel);else if(selRoom)showRoom(selRoom)}
function render(){
 const ev=LOG.events.slice().sort((a,b)=>ts(b.start)-ts(a.start));
 document.getElementById("banner").textContent=/example/.test(srcName)?"⚠ ده ملف مثال لاختبار الشكل فقط، مش بيانات حقيقية.":!loaded?'بيحمّل السجل...':(ev.length?(stale?'⚠ السجل قديم (آخر تحديث من أكتر من 15 دقيقة). الكل واقف.':'صفحة عرض فقط. كل اللي هنا مقروء من events.json اللي الفريق بيكتبه.'):'السجل فاضي: مفيش خطوة شغالة، فكل الموظفين واقفين. مفيش حركة مصطنعة.');
 document.getElementById('src').textContent='المصدر: '+srcName+(LOG.updated?' · آخر تحديث '+fmt(LOG.updated):'');
 // chat: only real messages
 const msgs=ev.filter(e=>e.message&&e.message.text);
 document.getElementById('chat').innerHTML=msgs.length?msgs.slice(0,30).map(e=>'<div><small>'+fmt(e.start)+'</small><b>'+nm(e.role)+' ← '+nm(e.message.to)+':</b> '+esc(e.message.text)+'</div>').join(''):'<div style="color:#b9aee6">مفيش رسائل في السجل.</div>';
 // hr
 document.getElementById('hr').innerHTML=E.filter(e=>e.id!=='director'&&e.id!=='hr').map(e=>{const s=stats(e.id);return '<div class="card"><b>'+e.n+'</b><br>مهام '+s.n+' · رفض '+s.rej+' · أخطاء '+s.err+' · إعادة شغل '+s.rework+' · متوسط الوقت '+(s.avg==null?'-':dur(s.avg))+(s.warn.length?'<br>⚠ '+s.warn.map(esc).join(' · '):'')+'</div>'}).join('');
 // meeting = latest event per role
 document.getElementById('meet').innerHTML=E.map(e=>{const l=e.last;return '<div class="card"><b>'+e.n+'</b> <span class="tag '+e.st+'">'+ST[e.st]+'</span><br>'+(l?esc(l.task||'')+(l.output_summary?' — '+esc(l.output_summary):''):'<span style="color:#b9aee6">مفيش نشاط مسجل</span>')+'</div>'}).join('');
 // board
 const col={'شغال دلوقتي':x=>x.status==='running'&&!x.end,'مستني موافقة':x=>x.status==='waiting_approval','خلّص':x=>x.status==='done','رُفض / خطأ':x=>x.status==='rejected'||x.status==='error'};
 document.getElementById('board').innerHTML=Object.entries(col).map(([h,f])=>'<div class="box"><h2>'+h+'</h2>'+(ev.filter(f).map(x=>'<div class="card"><b>'+nm(x.role)+'</b><br>'+esc(x.task||'')+'</div>').join('')||'<div style="color:#b9aee6;font-size:13px">فاضي</div>')+'</div>').join('');
 // audit
 document.getElementById('log').innerHTML=ev.length?ev.map(x=>'<div><small>'+fmt(x.start)+'</small><b>'+nm(x.role)+':</b> '+esc(x.task||'')+' <span class="tag '+stOf(x)+'">'+(x.status||'')+'</span>'+(x.end&&x.start?' <small>'+dur(ts(x.end)-ts(x.start))+'</small>':'')+(x.reviewer?'<br>المراجع ('+nm(x.reviewer.role)+'): '+esc(x.reviewer.verdict||'')+(x.reviewer.note?' — '+esc(x.reviewer.note):''):'')+(x.hr_note?'<br>⚠ HR: '+esc(x.hr_note):'')+'</div>').join(''):'<div style="color:#b9aee6">السجل فاضي.</div>';
}
function nm(id){const e=E.find(x=>x.id===id);return e?e.n:esc(id||'')}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const info=document.getElementById('info');
function bubbles(){document.querySelectorAll('.bub').forEach(b=>b.remove());
 E.forEach(e=>{if(e.st!=='run'||!e.cur||!e.cur.message)return;const el=document.createElement('div');el.className='bub';el.textContent=e.cur.message.text;el.style.left=(e.x/480*100)+'%';el.style.top=((e.y-22)/H*100)+'%';stage.appendChild(el)})}
function showE(e){const c=e.cur||e.last;const s=stats(e.id);
 info.innerHTML='<h2>'+e.n+'</h2><span class="tag '+e.st+'">'+ST[e.st]+'</span><p>'+e.d+'</p>'+(c?'<div class="card"><b>آخر مهمة:</b> '+esc(c.task||'')+'<br>الحالة: '+esc(c.status||'')+(c.start?'<br>بدأت: '+fmt(c.start):'')+(c.end?' · انتهت: '+fmt(c.end):'')+(c.output_summary?'<br>الناتج: '+esc(c.output_summary):'')+(c.reviewer?'<br>المراجع: '+esc(c.reviewer.verdict||'')+(c.reviewer.note?' — '+esc(c.reviewer.note):''):'')+(c.hr_note?'<br>⚠ HR: '+esc(c.hr_note):'')+'</div>':'<p style="color:#b9aee6">مفيش نشاط مسجل. واقف.</p>')+'<p style="font-size:13px">مهام '+s.n+' · رفض '+s.rej+' · أخطاء '+s.err+' · إعادة شغل '+s.rework+'</p>'}
function showRoom(id){const name=id==='dir'?'غرفة المخرج':R.find(r=>r.id===id).n;info.innerHTML='<h2>'+name+'</h2>'+E.filter(e=>e.r===id).map(e=>'<div class="card"><b>'+e.n+'</b> <span class="tag '+e.st+'">'+ST[e.st]+'</span><br>'+((e.cur||e.last)?esc((e.cur||e.last).task||''):'واقف')+'</div>').join('')}
cv.addEventListener('click',ev=>{const b=cv.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width*480,y=(ev.clientY-b.top)/b.height*H;
 let hit=null;E.forEach(e=>{if(Math.abs(x-e.x)<9&&y>e.y-20&&y<e.y+12)hit=e});
 if(hit){sel=hit;selRoom=null;showE(hit);return}
 if(y>8&&y<58&&x>8&&x<470){selRoom='dir';sel=null;showRoom('dir');return}
 for(const r of R){const p=RR[r.id];if(x>=p.x&&x<=p.x+RW&&y>=p.y&&y<=p.y+RH){selRoom=r.id;sel=null;showRoom(r.id);return}}});
document.getElementById('spd').onclick=function(){speed=speed===1?2:speed===2?4:1;this.textContent='سرعة ×'+speed};
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x===b));['company','office','depts','gm','meet','meetlib','board','audit'].forEach(t=>document.getElementById('t-'+t).classList.toggle('hide',t!==b.dataset.t))});
// load log (same folder). ?src=file only for local tests of the schema.
const q=new URLSearchParams(location.search).get('src');if(q&&/^[\w.\-]+\.json$/.test(q))srcName=q;
const LIVE_SRC='https://ahmed-kids-studio-2026.github.io/studio-dash-7k2m/';
async function fetchLog(name){const r=await fetch(name+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();if(!j||!Array.isArray(j.events))throw 0;return j}
async function load(){try{try{LOG=await fetchLog(srcName)}catch(e1){if(srcName!=='events.json')throw e1;LOG=await fetchLog(LIVE_SRC+'events.json');srcName=LIVE_SRC+'events.json'}}catch(e){LOG={events:[]}}
 loaded=true;stale=!!LOG.updated&&(Date.now()-ts(LOG.updated)>15*60000)&&!/example/.test(srcName);apply();bubbles()}
load();setInterval(load,10000);


// ===== company floor (schema 2) =====
const CD=()=> (LOG.departments||[]);
const MEETS=()=> (LOG.meetings||[]);
const cvs2=document.getElementById('cv2');
const g2=cvs2.getContext('2d');
const W2=480,H2=340,RX2=[8,167,326],RY2=[8,90,172],RW2=146,RH2=74;
const CONF={x:8,y:254,w:370,h:78},TEA={x:386,y:254,w:86,h:78};
const HAIRS=['#3b2314','#222','#6b3b1a','#7a4a21','#2b1b12','#4a2c17','#5a3a1a','#1a1a2e','#442222'];
let CM=[],ctime=0,selD=null;
const chairPos=i=>{const cx=CONF.x+CONF.w/2-10,ty=CONF.y+32;return i<5?{x:cx-56+i*28,y:ty+2}:{x:cx-42+(i-5)*28,y:ty+34}};
function activeMeet(){for(const m of MEETS()){if(m.status==='active'&&!stale){const t0=ts(m.date),dur=(m.duration_min||15)*60000;if(!isNaN(t0)&&Date.now()<t0+dur)return m}}return null}
function initCompany(){
 CM=CD().map((d,i)=>{const rx=RX2[i%3],ry=RY2[(i/3)|0];
  return{d,rx,ry,px:rx+RW2/2,py:ry+44,mode:'stand',mt:1+Math.random()*3,dir:1,bub:0,run:false,hair:HAIRS[i%9],chair:i};});
}
function r2(x,y,w,h,c){g2.fillStyle=c;g2.fillRect(Math.round(x),Math.round(y),w,h)}
function floor2(x,y,w,h,a,b){for(let i=0;i<w;i+=8)for(let j=0;j<h;j+=8)r2(x+i,y+j,8,8,((i+j)/8)%2?a:b)}
function cdesk(x,y,on,blink){r2(x-14,y+14,28,7,'#92400e');r2(x-14,y+21,3,5,'#6b2f0a');r2(x+11,y+21,3,5,'#6b2f0a');
 r2(x-6,y+6,12,9,'#111');r2(x-5,y+7,10,6,on?(blink?'#7dd3fc':'#38bdf8'):'#334155');r2(x-1,y+15,2,2,'#111');
 r2(x-3,y+20,2,2,'#475569')}
function croom(d,rx,ry){
 floor2(rx,ry,RW2,RH2,'#2a2150','#322759');
 r2(rx,ry+RH2-4,RW2,4,'#00000022');
 r2(rx,ry,RW2,14,d.color);r2(rx,ry+14,RW2,2,'#00000055');
 g2.strokeStyle='#0d0a1f';g2.lineWidth=2;g2.strokeRect(rx+1,ry+1,RW2-2,RH2-2);
 g2.fillStyle='#fff';g2.font='bold 10px Tahoma';g2.textAlign='center';g2.fillText(d.name,rx+RW2/2,ry+11);
 floor2(rx+40,ry+56,66,12,'#3d2a5c','#443066');
 cdesk(rx+32,ry+28,d.activity==='running'&&!stale,Math.floor(ctime*3)%2);
 cdesk(rx+RW2-32,ry+28,d.activity==='running'&&!stale,!Math.floor(ctime*3)%2);
 r2(rx+8,ry+RH2-16,5,8,'#16a34a');r2(rx+9,ry+RH2-9,3,6,'#92400e');
 r2(rx+RW2-13,ry+RH2-15,4,7,'#15803d');r2(rx+RW2-12,ry+RH2-9,2,5,'#92400e')}
function cperson(m){const x=Math.round(m.px),y=Math.round(m.py);
 g2.globalAlpha=.3;r2(x-5,y+9,11,3,'#000');g2.globalAlpha=1;
 const stc=m.d.activity==='running'&&!stale?'#4ade80':(m.mode==='sit'||m.mode==='tomeet')?'#0ea5e9':'#a3a3a3';
 r2(x-4,y-14,9,4,m.hair);r2(x-4,y-11,9,7,'#f2c9a0');r2(x-2,y-9,1,1,'#222');r2(x+2,y-9,1,1,'#222');
 r2(x-5,y-4,11,8,m.d.color);
 if(m.mode!=='sit'){r2(x-4,y+4,3,5,'#1e1b4b');r2(x+1,y+4,3,5,'#1e1b4b')}
 if((m.mode==='work'||m.run)&&Math.floor(ctime*6)%2)r2(x-6,y-1,2,2,'#f2c9a0');
 r2(x-2,y-19,5,4,stc);r2(x-2,y-19,5,1,'#fff6')}
function tea(x,y){r2(x-6,y-8,12,10,'#6b2f0a');r2(x-4,y-12,8,5,'#e5e7eb');r2(x+4,y-11,3,3,'#e5e7eb')}
function drawConf(){
 const{x,y,w,h}=CONF;
 floor2(x,y,w,h,'#2e2456','#372a64');
 r2(x,y+h-4,w,4,'#00000022');
 r2(x,y,w,14,'#0ea5e9');r2(x,y+14,w,2,'#00000055');
 g2.strokeStyle='#0d0a1f';g2.lineWidth=2;g2.strokeRect(x+1,y+1,w-2,h-2);
 const am0=activeMeet();
 g2.fillStyle='#fff';g2.font='bold 10px Tahoma';g2.textAlign='center';
 g2.fillText(am0?((am0.emergency?'⚠ اجتماع طارئ: ':'اجتماع شغال: ')+(am0.topic||'')):'قاعة الاجتماعات',x+w/2,y+11,w-12);
 r2(x+6,y+20,12,52,'#6b2f0a');
 for(let i=0;i<4;i++)r2(x+8,y+24+i*12,8,8,['#a855f7','#22c55e','#eab308','#f97316'][i%4]);
 const cx=x+w/2-10,ty=y+32;
 r2(cx-72,ty+6,144,18,'#92400e');r2(cx-72,ty+6,144,3,'#b45309');
 r2(cx-66,ty+24,6,8,'#6b2f0a');r2(cx+60,ty+24,6,8,'#6b2f0a');
 for(let i=0;i<9;i++){const c=chairPos(i);r2(c.x-4,c.y-6,9,6,'#475569');r2(c.x-4,c.y,9,2,'#334155')}
 const am=activeMeet();
 if(am){for(let i=0;i<5;i++)r2(cx-56+i*28,ty+9,8,10,'#f8fafc');
  g2.fillStyle='#7c2d12';g2.font='bold 9px Tahoma';g2.textAlign='center';
  g2.fillText(am.emergency?'⚠ اجتماع طارئ':'اجتماع شغال',cx,y+26)}
 g2.beginPath();g2.arc(x+w-24,y+32,7,0,7);g2.fillStyle='#f8fafc';g2.fill();g2.strokeStyle='#333';g2.lineWidth=1;g2.stroke();
 r2(x+w-25,y+27,1,5,'#333');r2(x+w-24,y+31,4,1,'#333')}
function drawTea(){
 const{x,y,w,h}=TEA;
 floor2(x,y,w,h,'#2a2150','#322759');
 r2(x,y+h-4,w,4,'#00000022');
 r2(x,y,w,14,'#f59e0b');g2.strokeStyle='#0d0a1f';g2.lineWidth=2;g2.strokeRect(x+1,y+1,w-2,h-2);
 g2.fillStyle='#fff';g2.font='bold 9px Tahoma';g2.textAlign='center';g2.fillText('ركن الشاي',x+w/2,y+11);
 r2(x+8,y+32,w-16,6,'#92400e');
 r2(x+12,y+24,6,8,'#e5e7eb');r2(x+22,y+26,5,6,'#f87171');r2(x+31,y+25,6,7,'#60a5fa');
 tea(x+w/2,y+h-14)}
function drawCompany(){
 floor2(0,0,W2,H2,'#1b1536','#201943');
 CD().forEach((d,i)=>{const rx=RX2[i%3],ry=RY2[(i/3)|0];
  if(d.built)croom(d,rx,ry);
  else{floor2(rx,ry,RW2,RH2,'#231c46','#282052');
   g2.strokeStyle='#6d4fd6';g2.setLineDash([4,3]);g2.strokeRect(rx+1,ry+1,RW2-2,RH2-2);g2.setLineDash([]);
   g2.fillStyle=d.color;g2.globalAlpha=.35;g2.fillRect(rx,ry,RW2,14);g2.globalAlpha=1;
   g2.fillStyle='#fff';g2.font='bold 10px Tahoma';g2.textAlign='center';g2.fillText(d.name,rx+RW2/2,ry+11);
   g2.fillStyle='#b9aee6';g2.font='9px Tahoma';g2.fillText('قريبًا',rx+RW2/2,ry+RH2/2+8)}
  if(selD===d.id){g2.strokeStyle='#ffcb2f';g2.lineWidth=2;g2.strokeRect(rx+1,ry+1,RW2-2,RH2-2)}});
 drawConf();drawTea();
 [...CM].sort((a,b)=>a.py-b.py).forEach(m=>{if(m.d.built)cperson(m)});
 const cands=CM.filter(m=>m.d.built&&m.bub>0&&m.mode!=='sit'&&m.mode!=='tomeet');
 if(cands.length){const m=cands[Math.floor(ctime/2.5)%cands.length];
  const t=m.mode==='work'?(m.d.last_result||'').slice(0,36):'☕';
  g2.font='8px Tahoma';const bw=Math.max(26,t.length*5.2);
  const bx=Math.min(Math.max(m.px-bw/2,4),W2-bw-4);
  let by=m.py-40;const rt=m.mode==='tea'?TEA.y:m.ry;
  if(by<rt+16)by=m.py+12;if(by>H2-16)by=H2-16;
  g2.fillStyle='#fffdf0';g2.strokeStyle='#333';g2.fillRect(bx,by,bw,13);g2.strokeRect(bx,by,bw,13);
  g2.fillStyle='#222';g2.textAlign='center';g2.fillText(t,bx+bw/2,by+10)}
}
function stepCompany(dt){ctime+=dt;
 const am=activeMeet();
 CM.forEach(m=>{if(!m.d.built)return;
  const running=m.d.activity==='running'&&!stale;
  if(am)m.mode=(m.mode==='sit'||m.mode==='tomeet')?m.mode:'tomeet';
  else if(m.mode==='sit'||m.mode==='tomeet'){m.mode='stand';m.mt=1}
  else if(running&&m.mode!=='work'){m.mode='work';m.mt=2}
  else if(!running&&m.mode==='work'){m.mode='stand';m.mt=2}
  m.mt-=dt;
  if(m.mode==='tomeet'){const c=chairPos(m.chair),dx=c.x-m.px,dy=c.y-m.py,dl=Math.hypot(dx,dy);
   const sp=am&&am.emergency?85:36;m.run=!!(am&&am.emergency);
   if(dl>3){m.px+=dx/dl*sp*dt;m.py+=dy/dl*sp*dt}else{m.mode='sit';m.run=false;m.bub=0;m.mt=2+Math.random()*3}}
  else if(m.mode==='sit'){if(m.mt<=0){m.mt=4+Math.random()*4;m.bub=2.5}m.bub=Math.max(0,m.bub-dt)}
  else if(m.mode==='work'){m.px+=m.dir*22*dt;
   const lo=m.rx+20,hi=m.rx+RW2-20;
   if(m.px>hi){m.px=hi;m.dir=-1}if(m.px<lo){m.px=lo;m.dir=1}
   m.bub=Math.max(0,m.bub-dt);if(m.mt<=0){m.mt=2+Math.random()*2;m.bub=2.5}}
  else if(m.mode==='stand'){m.px+=(m.rx+RW2/2-m.px)*dt*2;
   if(m.mt<=0){if(Math.random()<.5){m.mode='tea';m.tx=TEA.x+14+Math.random()*(TEA.w-28);m.ty=TEA.y+TEA.h-10}else{m.mt=2+Math.random()*3}}}
  else if(m.mode==='tea'){const dx=m.tx-m.px,dy=m.ty-m.py,dl=Math.hypot(dx,dy);
   if(dl>3){m.px+=dx/dl*30*dt;m.py+=dy/dl*30*dt}
   else{m.bub=2;m.mt-=dt*2;if(m.mt<=-3){m.mode='stand';m.mt=3+Math.random()*3;m.bub=0}}}});
 drawCompany()}
function showDept(id){selD=id;const d=CD().find(x=>x.id===id);if(!d)return;
 document.getElementById('cinfo').innerHTML='<h2>'+esc(d.name)+'</h2>'
 +'<span class="tag '+(d.activity==='running'?'run':'idle')+'">'+(d.activity==='running'?'شغال':'واقف')+'</span> '
 +(d.built?'':'<span class="tag wait">لسه متبنيش</span>')
 +'<div class="card" style="margin-top:8px"><b>المدير:</b> '+esc(d.manager)+'<br><b>الفريق:</b> '+d.staff_count+'<br><b>الحالة:</b> '+esc(d.status_note||'')+'</div>'
 +'<div class="card"><b>آخر نتيجة:</b> '+esc(d.last_result||'لا يوجد')+(d.last_event?'<br><small>'+esc(fmt(d.last_event)):'')+'</small></div>'}
cvs2.addEventListener('click',ev=>{const b=cvs2.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width*W2,y=(ev.clientY-b.top)/b.height*H2;
 if(x>=CONF.x&&x<=CONF.x+CONF.w&&y>=CONF.y&&y<=CONF.y+CONF.h){document.querySelector('[data-t="meetlib"]').click();return}
 CD().forEach((d,i)=>{const rx=RX2[i%3],ry=RY2[(i/3)|0];if(x>=rx&&x<=rx+RW2&&y>=ry&&y<=ry+RH2)showDept(d.id)})});
function renderCompany(){
 const ds=CD();
 document.getElementById('deptcards').innerHTML=ds.map(d=>'<div class="card" style="border-inline-start:4px solid '+d.color+'"><b>'+esc(d.name)+'</b> <span class="tag '+(d.activity==='running'?'run':'idle')+'">'+(d.activity==='running'?'شغال':'واقف')+'</span>'+(d.built?'':' <span class="tag wait">قريبًا</span>')+'<br><small>المدير: '+esc(d.manager)+' · فريق '+d.staff_count+'</small><br>'+esc(d.last_result||'')+'</div>').join('');
 const gm=LOG.gm||{text:'لا يوجد ملخص.'};
 document.getElementById('gmsum').innerHTML='<div class="card">'+esc(gm.text||'').replace(/\n/g,'<br>')+'</div>';
 const acts=ds.filter(d=>d.last_event).sort((a,b)=>(b.last_event||'').localeCompare(a.last_event||''));
 document.getElementById('actlog').innerHTML=(acts.map(d=>'<div><small>'+fmt(d.last_event)+'</small><b>'+esc(d.name)+':</b> '+esc(d.last_result||'')+'</div>').join(''))||'<div style="color:#b9aee6">مفيش نشاط مسجل.</div>';
 const ms=MEETS().slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 document.getElementById('meetlib').innerHTML=ms.length?ms.map(m=>'<div class="card"><b>'+esc(m.topic||'اجتماع')+'</b> '+(m.status==='active'?'<span class="tag run">شغال دلوقتي</span>':'<span class="tag done">خلّص</span>')+(m.emergency?' <span class="tag err">طارئ</span>':'')+'<br><small>'+esc(m.date?new Date(m.date).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'}):'')+'</small><br>'+esc(m.summary||'')+'</div>').join(''):'<div style="color:#b9aee6">مفيش اجتماعات مسجلة لسه.</div>';
}
let _synced=-1;
function tick(){const n=performance.now();
 if(LOG.departments&&CM.length!==LOG.departments.length)initCompany();
 if(LOG.updated&&LOG.updated!==_synced){_synced=LOG.updated;renderCompany()}
 stepCompany(Math.min(.05,(n-_last2)/1000));_last2=n;requestAnimationFrame(tick)}
let _last2=performance.now();
tick();



