/* غرفة المكتب 3D */

/* ================= شركة أحمد — غرفة العمليات (معاينة محاكاة) ================= */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var LSKEY='ahmed-ops-preview-v1';
var NOW=Date.now();
var MIN=60000, HOUR=3600000, DAY=86400000;

/* ---------- constants ---------- */
var DEPTS=[
 {id:'marketing',name:'قسم التسويق',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M17 8a5 5 0 0 1 0 8"/></svg>',color:'#f59e0b',stage:0,desc:'الفكرة، الرسائل، خطة الحملة والمحتوى.'},
 {id:'design',name:'قسم التصميم',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="9.5" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/></svg>',color:'#ff7a59',stage:1,desc:'المواد البصرية والبانرات وشاشات الواجهة.'},
 {id:'dev',name:'قسم التطوير',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6 3 12l5 6M16 6l5 6-5 6"/></svg>',color:'#3b82f6',stage:2,desc:'صفحات الهبوط والتطبيق وربط الأنظمة.'},
 {id:'review',name:'منطقة المراجعة',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',color:'#a78bfa',stage:3,desc:'فحص الجودة والمراجعة اللغوية قبل الإنتاج.'},
 {id:'production',name:'قسم الإنتاج',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',color:'#22c55e',stage:4,desc:'المونتاج والصوت وتجهيز النسخة النهائية.'},
 {id:'meeting',name:'غرفة الاجتماعات',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',color:'#0ea5e9',stage:-1,desc:'الاجتماعات والقرارات اللي بتطلع منها مهام.'},
 {id:'manager',name:'مكتب المدير',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>',color:'#f97316',stage:-1,desc:'الاعتماد والقرارات اللي محتاجة أحمد.'},
 {id:'waiting',name:'منطقة الانتظار',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v16M16 4v16"/></svg>',color:'#94a3b8',stage:-1,desc:'مستني مدخلات، أو في استراحة.'},
 {id:'blocked',name:'المهام المتعطلة',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>',color:'#ef4444',stage:-1,desc:'عوائق ونقص بيانات بتوقف الشغل.'}
];
var ZONE_ORDER=['marketing','design','dev','meeting','review','production','manager','waiting','blocked'];
/* ===== v6: base plan image (generated in the studio). Empty = drawn CSS plan.
   boxes are [left%, top%, width%, height%] of the image; agents + lines ride on top. ===== */
var PLAN={src:'3-plan.jpg',ar:(1580/1052),base:1,boxes:{
 marketing:[17.6,31.4,20.3,23.0],design:[27.7,12.5,20.3,20.9],dev:[62.2,39.7,24.3,27.2],
 meeting:[44.9,60.6,18.2,20.9],review:[9.5,47.1,17.2,23.0],production:[32.8,57.5,12.2,16.7],
 manager:[39.9,73.2,16.2,18.8],waiting:[78.4,29.3,14.2,16.7],blocked:[88.5,43.9,9.1,12.5]}};
var STAGES=['marketing','design','dev','review','production'];
var STAGE_AR=STAGES.map(function(s){return dept(s).name});
var STATUS={
 working:{label:'يعمل الآن',c:'#22c55e',cls:'p-working',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg>'},
 meeting:{label:'في اجتماع',c:'#3b82f6',cls:'p-meeting',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>'},
 reviewing:{label:'يراجع مهمة',c:'#f97316',cls:'p-reviewing',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>'},
 waiting:{label:'ينتظر مدخلات',c:'#eab308',cls:'p-waiting',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'},
 delivering:{label:'يسلّم مهمة',c:'#06b6d4',cls:'p-delivering',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9m0 0 4 4m-4-4-4 4"/><path d="M4 5h16"/></svg>'},
 available:{label:'متاح',c:'#94a3b8',cls:'p-available',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>'},
 stopped:{label:'متوقف',c:'#64748b',cls:'p-stopped',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v16M16 4v16"/></svg>'},
 needs_manager:{label:'يحتاج إلى تدخل المدير',c:'#ef4444',cls:'p-needs_manager',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>'},
 blocked:{label:'لديه عائق',c:'#ef4444',cls:'p-blocked',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>'},
 break:{label:'في استراحة',c:'#a78bfa',cls:'p-break',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'}
};
var TSTAT={
 active:{label:'نشطة',cls:'p-working'},
 reviewing:{label:'تحتاج مراجعة',cls:'p-reviewing'},
 waiting:{label:'بانتظار',cls:'p-waiting'},
 blocked:{label:'متعطلة',cls:'p-blocked'},
 late:{label:'متأخرة',cls:'p-needs_manager'},
 done:{label:'مكتملة',cls:'p-available'}
};
var PST={active:{l:'نشط',c:'#22c55e'},review:{l:'يحتاج مراجعة',c:'#f59e0b'},late:{l:'متأخر',c:'#ef4444'},hold:{l:'متوقف',c:'#94a3b8'},done:{l:'مكتمل',c:'#3b82f6'}};

var IC={user:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>'};
function dept(id){for(var i=0;i<DEPTS.length;i++)if(DEPTS[i].id===id)return DEPTS[i];return DEPTS[0]}
function agent(id){for(var i=0;i<S.agents.length;i++)if(S.agents[i].id===id)return S.agents[i];return null}
function task(id){for(var i=0;i<S.tasks.length;i++)if(S.tasks[i].id===id)return S.tasks[i];return null}
function project(id){for(var i=0;i<S.projects.length;i++)if(S.projects[i].id===id)return S.projects[i];return null}

/* ---------- helpers ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pad(n){return n<10?'0'+n:''+n}
function fmtTime(t){if(!t)return '—';var d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())}
function fmtDate(t){if(!t)return '—';var d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)}
function fmtFull(t){if(!t)return '—';var d=new Date(t);return fmtDate(t)+' · '+fmtTime(t)}
function ago(t){if(!t)return '—';var s=Math.max(0,Math.round((Date.now()-t)/1000));
 if(s<60)return 'الآن';var m=Math.round(s/60);if(m<60)return 'قبل '+m+' دقيقة';
 var h=Math.round(m/60);if(h<24)return 'قبل '+h+' ساعة';return 'قبل '+Math.round(h/24)+' يوم'}
function dueIn(t){if(!t)return '—';var d=t-Date.now();var s=d<0?'متأخرة ':'باقي ';
 d=Math.abs(d);var h=Math.round(d/HOUR);if(h<1)return (d<0?'متأخرة ':'باقي ')+Math.round(d/MIN)+' دقيقة';
 if(h<48)return s+h+' ساعة';return s+Math.round(h/24)+' يوم'}
function uid(p){S.seq++;return p+'-'+S.seq}
function clamp(n,a,b){return Math.max(a,Math.min(b,n))}
function initials(n){var p=String(n).split(' ');return p[0].charAt(0)+(p[1]?p[1].charAt(0):'')}
function pill(st){var s=STATUS[st]||STATUS.available;return '<span class="pill '+s.cls+'"><i></i>'+s.label+'</span>'}
function tpill(st){var s=TSTAT[st]||TSTAT.active;return '<span class="pill '+s.cls+'"><i></i>'+s.label+'</span>'}
function av(a,size){var sz=size||32;return '<div class="av" style="width:'+sz+'px;height:'+sz+'px;--sc:'+(STATUS[a.status]||STATUS.available).c+';border-color:'+(STATUS[a.status]||STATUS.available).c+';font-size:'+Math.round(sz*0.38)+'px">'+esc(initials(a.name))+'</div>'}

/* ---------- state ---------- */
var S=null;
var SIM={timer:null,running:false,speed:1};

function seed(){
 var n=Date.now();
 var A=[
  {id:'s1',name:'كاتب السكربتات',role:'سكربتات فيديو',dept:'design',status:'working',task:'t1',next:null,delivered:0,waiting:0,meetings:0,last:n-30*MIN,moves:[]},
  {id:'s2',name:'المخرج',role:'إخراج',dept:'design',status:'working',task:'t1',next:null,delivered:0,waiting:0,meetings:0,last:n-28*MIN,moves:[]},
  {id:'s3',name:'صور المشاهد',role:'برومبتات صور',dept:'design',status:'working',task:'t1',next:null,delivered:0,waiting:0,meetings:0,last:n-35*MIN,moves:[]},
  {id:'s4',name:'المونتاج',role:'مونتاج',dept:'design',status:'working',task:'t2',next:null,delivered:0,waiting:0,meetings:0,last:n-40*MIN,moves:[]},
  {id:'s5',name:'الصوت والتعليق',role:'تعليق صوتي',dept:'design',status:'working',task:'t2',next:null,delivered:0,waiting:0,meetings:0,last:n-45*MIN,moves:[]},
  {id:'s6',name:'الأنيميشن',role:'أنيميشن 2D',dept:'design',status:'working',task:'t1',next:null,delivered:0,waiting:0,meetings:0,last:n-50*MIN,moves:[]},
  {id:'s7',name:'وكيل 3D',role:'مشاهد 3D',dept:'design',status:'working',task:'t1',next:null,delivered:0,waiting:1,meetings:0,last:n-40*MIN,moves:[]},
  {id:'r1',name:'المدقق الشرعي',role:'تدقيق شرعي',dept:'review',status:'working',task:'t4',next:null,delivered:0,waiting:0,meetings:0,last:n-20*MIN,moves:[]},
  {id:'r2',name:'المدقق اللغوي',role:'تدقيق عربي',dept:'review',status:'working',task:'t4',next:null,delivered:0,waiting:0,meetings:0,last:n-22*MIN,moves:[]},
  {id:'r3',name:'مدقق التايتل',role:'تايتلات',dept:'review',status:'working',task:'t4',next:null,delivered:0,waiting:0,meetings:0,last:n-24*MIN,moves:[]},
  {id:'r4',name:'QA',role:'فحص قبل النشر',dept:'review',status:'working',task:'t4',next:null,delivered:0,waiting:0,meetings:0,last:n-26*MIN,moves:[]},
  {id:'r5',name:'الباحث',role:'بحث وأدوات',dept:'review',status:'working',task:'t4',next:null,delivered:0,waiting:0,meetings:0,last:n-25*MIN,moves:[]},
  {id:'d1',name:'CTO',role:'معمارية',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-60*MIN,moves:[]},
  {id:'d2',name:'باك إند',role:'سيرفر وAPI',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-12*MIN,moves:[]},
  {id:'d3',name:'فرونت إند',role:'واجهات',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-14*MIN,moves:[]},
  {id:'d4',name:'الأمن',role:'أمن',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-70*MIN,moves:[]},
  {id:'d5',name:'مراجع الكود',role:'مراجعة كود',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-65*MIN,moves:[]},
  {id:'d6',name:'التيستنج',role:'اختبارات',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-80*MIN,moves:[]},
  {id:'d7',name:'DBA',role:'قواعد بيانات',dept:'dev',status:'available',task:'t3',next:null,delivered:0,waiting:0,meetings:0,last:n-90*MIN,moves:[]},
  {id:'m1',name:'المدير العام',role:'إدارة عليا',dept:'manager',status:'meeting',task:null,next:null,delivered:0,waiting:0,meetings:1,last:n-6*MIN,moves:[]},
  {id:'m2',name:'HR',role:'تقييم الأداء',dept:'manager',status:'meeting',task:null,next:null,delivered:0,waiting:0,meetings:1,last:n-8*MIN,moves:[]},
  {id:'b1',name:'النشر والإعلام',role:'سوشيال ميديا',dept:'marketing',status:'available',task:null,next:null,delivered:0,waiting:0,meetings:0,last:n-100*MIN,moves:[]},
  {id:'b2',name:'المبيعات',role:'بيع ومتابعة',dept:'marketing',status:'available',task:null,next:null,delivered:0,waiting:0,meetings:0,last:n-110*MIN,moves:[]},
  {id:'b3',name:'المشتريات',role:'موردين',dept:'production',status:'available',task:null,next:null,delivered:0,waiting:0,meetings:0,last:n-120*MIN,moves:[]},
  {id:'b4',name:'الحسابات',role:'ميزانية',dept:'production',status:'available',task:null,next:null,delivered:0,waiting:0,meetings:0,last:n-130*MIN,moves:[]}
 ];
 var T=[
  {id:'t1',title:'رندر الفرخة 3D — نسخة 23',project:'p1',dept:'design',assignee:'s7',status:'active',progress:32,priority:'high',start:n-3*DAY,due:n+2*DAY,note:'محتاج GPU أو كريدت مدفوع. المتاح مجانًا: كوتا Flow/Gemini محدودة، فالتنفيذ مش تلقائي.',comments:[],files:[]},
  {id:'t2',title:'فيلم الفريج — تصحيح الفرو',project:'p1',dept:'production',assignee:'s4',status:'done',progress:100,priority:'high',start:n-3*DAY,due:n-DAY,note:'اتسلّم ١٤ ديسمبر ٨:٣٤ م.',comments:[],files:[]},
  {id:'t3',title:'لوحة المكتب — نسخة حقيقية',project:'p2',dept:'dev',assignee:'d2',status:'active',progress:45,priority:'high',start:n-DAY,due:n+3*DAY,note:'شيل المحاكاة، ثلاث وكلاء حقيقيين، وشات لكل واحد.',comments:[],files:[]},
  {id:'t4',title:'بحث: أدوات مجانية تنفع الفريق',project:'p3',dept:'review',assignee:'r5',status:'active',progress:60,priority:'med',start:n-2*DAY,due:n+DAY,note:'بحث في GitHub، وفحص ترخيص وأمان قبل أي إضافة.',comments:[],files:[]}
 ];
 T.forEach(function(t){t.history=[{ts:t.start,dept:t.dept,agent:t.assignee,note:'إنشاء المهمة'}];t.updatedAt=t.start;});
 var P=[
  {id:'p1',name:'سلسلة فيديوهات الأطفال',dept:'design',owner:'s1',progress:55,stage:'إنتاج',late:0,status:'active',updatedAt:n-40*MIN},
  {id:'p2',name:'لوحة المكتب',dept:'dev',owner:'a2',progress:45,stage:'تطوير',late:0,status:'active',updatedAt:n-12*MIN},
  {id:'p3',name:'أدوات الشركة',dept:'review',owner:'a3',progress:60,stage:'بحث',late:0,status:'active',updatedAt:n-25*MIN}
 ];
 var M=[];
 var ACT=[
  {id:'e1',ts:n-12*MIN,kind:'work',agent:'a2',text:'المبرمج نشر نسخة اللوحة على لينك المعاينة',dept:'dev'},
  {id:'e2',ts:n-25*MIN,kind:'work',agent:'a3',text:'الباحث راجع تراخيص أدوات جديدة قبل إضافتها',dept:'review'},
  {id:'e3',ts:n-40*MIN,kind:'work',agent:'a1',text:'الاستوديو جرّب رندر جديد للفرخة على الكوتا المجانية',dept:'design'},
  {id:'e4',ts:n-16*HOUR,kind:'approve',agent:'a1',text:'الاستوديو سلّم فيلم الفريج بعد تصحيح الفرو',dept:'production'}
 ];
 var AL=[];
 return {v:1,seq:100,agents:A,tasks:T,projects:P,meetings:M,activity:ACT,alerts:AL,updatedAt:n,
  sim:{running:false,speed:1},filters:{status:'all',dept:'all'},moves:0};
}
function load(){
 try{var raw=localStorage.getItem(LSKEY);if(raw){var d=JSON.parse(raw);if(d&&d.v===1&&d.agents&&d.tasks){S=d;if(!S.alerts)S.alerts=[];if(!S.activity)S.activity=[];return}}}catch(e){}
 S=seed();
}
function save(){try{localStorage.setItem(LSKEY,JSON.stringify(S))}catch(e){}}

/* ================= activity / alerts helpers ================= */
var EVICON={work:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg>',handoff:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9m0 0 4 4m-4-4-4 4"/><path d="M4 5h16"/></svg>',review:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',meeting:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',block:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>',late:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',approve:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.5"/></svg>',note:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg>',create:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/><path d="M18 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/></svg>',move:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8"/><path d="M11 21l2-5-2-3 1-4 3 2 3 1"/><path d="M9 13l-2 3"/></svg>',status:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 5v6h-6"/></svg>',sim:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg>',deliver:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>'};
function addEvent(kind,agentId,text,deptId){
 var a=agentId?agent(agentId):null;
 S.activity.unshift({id:uid('e'),ts:Date.now(),kind:kind,agent:agentId||null,text:text,dept:deptId||(a?a.dept:null)});
 if(S.activity.length>120)S.activity.length=120;
}
function addAlert(o){
 S.alerts.unshift({id:uid('al'),ts:Date.now(),sev:o.sev||'mid',icon:o.icon||'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',title:o.title||'تنبيه',body:o.body||'',task:o.task||null,read:false,ignored:false});
 if(S.alerts.length>60)S.alerts.length=60;
}
function toast(msg,kind){
 var host=$('#toasts');var d=document.createElement('div');d.className='toast '+(kind||'');
 d.innerHTML='<span>'+(kind==='bad'?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>':kind==='warn'?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.5"/></svg>')+'</span><span>'+esc(msg)+'</span>';
 host.appendChild(d);
 setTimeout(function(){d.style.opacity='0';d.style.transform='translateY(8px)';d.style.transition='.3s';setTimeout(function(){d.remove()},320)},3200);
}
function touch(){S.updatedAt=Date.now();save()}

/* ================= floor / map ================= */
var HOSTS=['#floorHome','#floorMap'];
var moving={}; var activeMoves=0;

function chipHTML(t){
 var cls=t.status==='reviewing'?'review':(t.status==='blocked'||t.status==='late')?'blocked':t.status==='done'?'done':'';
 return '<div class="chip '+cls+'" data-task="'+t.id+'" title="'+esc(t.title)+' — '+TSTAT[t.status].label+'">'+esc(t.title)+'</div>';
}
function zoneHTML(id){
 var d=dept(id);
 var desks='';
 for(var r=0;r<2;r++)for(var c=0;c<3;c++){
  desks+='<div class="desk" style="left:'+(10+c*66)+'px;top:'+(64+r*58)+'px"><span class="mon"></span><span class="chair"></span></div>';
 }
 return '<div class="zone" data-zone="'+id+'" style="--zc:'+d.color+'">'+
  '<div class="zbar"></div>'+
  '<div class="zhead"><span class="zi">'+d.icon+'</span><span class="zn">'+esc(d.name)+'</span><span class="zc"></span></div>'+
  '<div class="zsub"></div>'+
  '<div class="desks">'+desks+'</div>'+
  '<div class="zchips"></div>'+
  '<i class="door"></i>'+
  (id==='meeting'?'<div class="longtable"></div>':'<div class="plant"></div>')+
  (id==='design'||id==='review'?'<div class="plant small"></div>':'')+
 '</div>';
}
function buildFloor(host){
 if(!host||host.dataset.built==='1')return;
 if(PLAN.src){
  host.classList.add('imgmode');
  host.style.setProperty('--ar',String(PLAN.ar||1.6));
  var card0=host.closest('.mapcard');if(card0)card0.classList.add('imgcard');
  var zs=ZONE_ORDER.map(function(id){
   var d=dept(id),b=PLAN.boxes[id]||[0,0,33,33];
   return '<div class="zone" data-zone="'+id+'" style="--zc:'+d.color+';--zx:'+b[0]+'%;--zy:'+b[1]+'%;--zw:'+b[2]+'%;--zh:'+b[3]+'%">'+
    '<div class="zhead"><span class="zi">'+d.icon+'</span><span class="zn">'+esc(d.name)+'</span></div></div>';
  }).join('');
  host.innerHTML='<button class="btn sm roomback" data-room-back="1"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg> رجوع للمكتب</button>'+
   '<div class="planlayer"><img class="planimg" alt="مخطط المكتب" src="'+PLAN.src+'">'+zs+
   '<div class="agents-layer"></div><svg class="pathsvg" viewBox="0 0 100 100" preserveAspectRatio="none"></svg></div>';
  host.dataset.built='1';
  host.addEventListener('click',function(ev){
   if(!host.classList.contains('zoomed'))return;
   if(ev.target.closest('[data-zone]')||ev.target.closest('.agent-dot')||ev.target.closest('.roombar')||ev.target.closest('[data-room-back]'))return;
   planZoom(host,null);
  });
  var im=host.querySelector('.planimg');
  if(im){im.addEventListener('load',function(){if(im.naturalWidth&&im.naturalHeight){PLAN.ar=im.naturalWidth/im.naturalHeight;host.style.setProperty('--ar',String(PLAN.ar));setTimeout(function(){updateFloor(host);fitPlan()},20)}})}
  return;
 }
 host.innerHTML=ZONE_ORDER.map(zoneHTML).join('')+'<div class="agents-layer"></div><svg class="pathsvg"></svg>';
 host.dataset.built='1';
}
window.__setPlan=function(src,ar){PLAN.src=src||'';if(ar)PLAN.ar=ar;
 HOSTS.forEach(function(h){var el=$(h);if(!el)return;el.dataset.built='';el.classList.remove('imgmode','zoomed');el.innerHTML='';var c=el.closest('.mapcard');if(c)c.classList.remove('imgcard')});
 HOSTS.forEach(function(h){var el=$(h);if(el)updateFloor(el)});fitPlan()};
function markRoomDots(host,deptId){
 var b=deptId?(PLAN.boxes[deptId]||null):null;
 [].slice.call(host.querySelectorAll('.agent-dot')).forEach(function(e){
  var inRoom=false;
  if(b){
   var px=parseFloat(e.style.getPropertyValue('--px')), py=parseFloat(e.style.getPropertyValue('--py'));
   if(!isNaN(px)&&!isNaN(py)) inRoom=(px>=b[0]-0.6&&px<=b[0]+b[2]+0.6&&py>=b[1]-0.6&&py<=b[1]+b[3]+0.6);
  }
  e.classList.toggle('inroom',inRoom);
 });
}
function planZoom(host,deptId){
 if(!host)return;
 var layer=host.querySelector('.planlayer');if(!layer)return;
 if(!deptId){host.classList.remove('zoomed');delete host.dataset.zoom;S.selDept=null;
  layer.style.transform='none';
  updateFloor(host);markRoomDots(host,null);var c0=host.closest('.mapcard');if(c0)placeLabels(host,c0);return}
 var b=PLAN.boxes[deptId];if(!b)return;
 var cx=b[0]+b[2]/2,cy=b[1]+b[3]/2;
 var z=Math.min(100/b[2],100/b[3])*0.9;z=Math.max(1.2,Math.min(z,4.5));
 host.classList.add('zoomed');host.dataset.zoom=deptId;
 layer.style.transform='translate('+(-(cx-50)*z).toFixed(3)+'%,'+(-(cy-50)*z).toFixed(3)+'%) scale('+z.toFixed(3)+')';
 host.style.setProperty('--inv',String((1/z).toFixed(3)));
 S.selDept=deptId;updateFloor(host);markRoomDots(host,deptId);var c1=host.closest('.mapcard');if(c1)placeLabels(host,c1);
}
function renderRoomBar(host){
 if(!host||!host.classList.contains('imgmode'))return;
 var id=host.dataset.zoom;
 var bar=host.querySelector('.roombar');
 if(!id){if(bar)bar.remove();return}
 var d=dept(id);
 var _dm=deskMap();
 var ags=S.agents.filter(function(a){var m=_dm[a.id];return m?m.room===id:a.dept===id});
 var tks=S.tasks.filter(function(t){return t.dept===id&&t.status!=='done'});
 if(!bar){bar=document.createElement('div');bar.className='roombar';host.appendChild(bar)}
 bar.innerHTML='<b>'+d.icon+' '+esc(d.name)+'</b><span class="dmuted" style="font-size:11px">'+ags.length+' وكيل · '+tks.length+' مهمة</span>'+
  '<span style="flex:1"></span>'+(tks.length?tks.slice(0,3).map(chipHTML).join(''):'<span class="dmuted" style="font-size:11px">مفيش مهام مفتوحة</span>')+
  '<button class="btn sm" data-room-dept="'+id+'">تفاصيل القسم</button>';
}
window.__planInfo=function(){var h=$('#floorHome');if(!h)return null;var c=h.closest('.mapcard');
 return {imgmode:h.classList.contains('imgmode'),src:PLAN.src,ar:PLAN.ar,floorW:h.offsetWidth,floorH:h.offsetHeight,cardW:c?c.clientWidth:0,dots:h.querySelectorAll('.agent-dot').length}};

function resolveDots(host){
 if(!host||!host.classList.contains('imgmode'))return;
 var els=[].slice.call(host.querySelectorAll('.agent-dot'));
 if(els.length<2)return;
 var hh=host.clientHeight,hw=host.clientWidth;if(!hh||!hw)return;
 var boxes=els.map(function(e){var r=e.getBoundingClientRect();return {e:e,x:r.left,y:r.top,w:r.width,h:r.height}});
 for(var pass=0;pass<16;pass++){
  var moved=false;
  for(var i=0;i<boxes.length;i++)for(var j=i+1;j<boxes.length;j++){
   var a=boxes[i],b=boxes[j];
   if(a.x<b.x+b.w-3&&b.x<a.x+a.w-3&&a.y<b.y+b.h-3&&b.y<a.y+a.h-3){
    var py=parseFloat(b.e.dataset.py0||b.e.style.getPropertyValue('--py'));if(isNaN(py))py=50;
    var px=parseFloat(b.e.dataset.px0||b.e.style.getPropertyValue('--px'));if(isNaN(px))px=50;
    var sy=(b.h+6)/hh*100,sx=(b.w+6)/hw*100;
    if(py+sy<=94){py+=sy;}
    else if(px-sx>=4){px-=sx;}
    else{py=Math.max(4,py-sy);}
    b.e.style.setProperty('--py',py.toFixed(2)+'%');
    b.e.style.setProperty('--px',px.toFixed(2)+'%');
    var r=b.e.getBoundingClientRect();b.x=r.left;b.y=r.top;b.w=r.width;b.h=r.height;
    moved=true;
   }
  }
  if(!moved)break;
 }
}
var SLOT_CACHE={};
function roomSlots(id){
 if(SLOT_CACHE[id])return SLOT_CACHE[id];
 var b=PLAN.boxes[id]||[0,0,33,33];
 var fx=[0.22,0.5,0.78], fy=[0.34,0.56,0.78];
 var cands=[];
 for(var r=0;r<3;r++)for(var c=0;c<3;c++){
  var x=b[0]+b[2]*fx[c], y=b[1]+b[3]*fy[r];
  x=Math.max(4,Math.min(93.5,x)); y=Math.max(4,Math.min(93.5,y));
  cands.push([x,y]);
 }
 var out=[];
 cands.forEach(function(c){
  for(var k=0;k<out.length;k++){
   var dx=Math.abs(c[0]-out[k][0]), dy=Math.abs(c[1]-out[k][1]);
   if(dx<4.2&&dy<7.4)return;
  }
  out.push(c);
 });
 SLOT_CACHE[id]=out;
 return out;
}
var DESKMAP=null,DESKKEY='';
function deskMap(){
 var key=S.agents.map(function(a){return a.id+':'+a.dept}).join('|');
 if(DESKMAP&&DESKKEY===key)return DESKMAP;
 var pool={};
 ZONE_ORDER.forEach(function(id){pool[id]=roomSlots(id).map(function(s){return {x:s[0],y:s[1],room:id,taken:false}})});
 var order=S.agents.slice().sort(function(a,b){return a.id<b.id?-1:1});
 var map={};
 order.forEach(function(a){
  var list=pool[a.dept]||[];
  for(var i=0;i<list.length;i++){if(!list[i].taken){list[i].taken=true;map[a.id]={x:list[i].x,y:list[i].y,room:a.dept};return}}
 });
 order.forEach(function(a){
  if(map[a.id])return;
  var b=PLAN.boxes[a.dept]||[50,50,1,1],cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,best=null,bd=1e9;
  ZONE_ORDER.forEach(function(id){pool[id].forEach(function(s){if(s.taken)return;var d=Math.sqrt((s.x-cx)*(s.x-cx)+(s.y-cy)*(s.y-cy));if(d<bd){bd=d;best=s}})});
  if(best){best.taken=true;map[a.id]={x:best.x,y:best.y,room:best.room}}
  else map[a.id]={x:cx,y:cy,room:a.dept};
 });
 DESKMAP=map;DESKKEY=key;
 return map;
}
function posFor(host,a,deptId){
 var zone=host.querySelector('[data-zone="'+deptId+'"]');
 if(!zone)return null;
 if(host.classList.contains('imgmode')){
  var m=deskMap()[a.id];
  if(!m)return null;
  return {x:Math.max(3,Math.min(94,m.x)),y:Math.max(3,Math.min(94,m.y)),pct:true};
 }
 var hr=host.getBoundingClientRect(),zr=zone.getBoundingClientRect();
 if(hr.width<20)return null;
 var same=S.agents.filter(function(x){return x.dept===deptId});
 var slot=Math.max(0,same.indexOf(a));
 var col=slot%3,row=Math.floor(slot/3);
 return {x:zr.left-hr.left+12+col*66,y:zr.top-hr.top+34+row*58};
}
function dotHTML(a){
 var st=STATUS[a.status]||STATUS.available;
 return '<div class="av" style="--sc:'+st.c+'"><span class="in">'+esc(initials(a.name))+'</span><span class="st"></span></div>'+
        '<div class="nm">'+esc(a.name)+'</div><div class="tlbl"></div>';
}
function ensureDots(host){
 S.agents.forEach(function(a){
  if(!host.querySelector('.agent-dot[data-agent="'+a.id+'"]')){
   var el=document.createElement('div');el.className='agent-dot';el.dataset.agent=a.id;el.innerHTML=dotHTML(a);
   el.addEventListener('click',function(ev){ev.stopPropagation();openAgent(a.id)});
   host.querySelector('.agents-layer').appendChild(el);
  }
 });
}
function updateFloor(host){
 if(!host)return;
 buildFloor(host);ensureDots(host);
 ZONE_ORDER.forEach(function(id){
  var zone=host.querySelector('[data-zone="'+id+'"]');if(!zone)return;
  var ags=S.agents.filter(function(a){return a.dept===id});
  var tks=S.tasks.filter(function(t){return t.dept===id&&t.status!=='done'});
  var late=tks.filter(function(t){return t.status==='late'}).length;
  var qc=zone.querySelector('.zc');if(qc)qc.innerHTML=ags.length+' '+IC.user;
  var qs=zone.querySelector('.zsub');if(qs)qs.innerHTML='<span>مهام '+tks.length+'</span>'+(late?'<span style="color:#ffb4b4">متأخرة '+late+'</span>':'')+(id==='meeting'&&activeMeeting()?'<span style="color:#9fe3ff">اجتماع جاري</span>':'');
  var qk=zone.querySelector('.zchips');if(qk)qk.innerHTML=tks.slice(0,3).map(chipHTML).join('')+(tks.length>3?'<span class="chip" style="background:#efe4cf;color:#6b5a3e;border-color:#ddcdb0">+'+(tks.length-3)+'</span>':'');
  zone.classList.toggle('sel',S.selDept===id);
 });
 S.agents.forEach(function(a){
  var el=host.querySelector('.agent-dot[data-agent="'+a.id+'"]');if(!el)return;
  var st=STATUS[a.status]||STATUS.available;
  var p=posFor(host,a,a.dept);
  if(p){if(p.pct){el.style.setProperty('--px',p.x+'%');el.style.setProperty('--py',p.y+'%');el.dataset.px0=p.x;el.dataset.py0=p.y}
   else{el.style.transform='translate('+p.x+'px,'+p.y+'px) rotateZ(36deg) rotateX(-50deg)'}}
  el.querySelector('.av').style.setProperty('--sc',st.c);
  el.querySelector('.av').setAttribute('title',a.name+' — '+st.label);
  var t=a.task?task(a.task):null;
  el.querySelector('.tlbl').textContent=t?t.title:(st.label);
  el.classList.toggle('moving',!!moving[a.id]);
  el.classList.toggle('inroom',host.dataset.zoom===a.dept);
 });
 resolveDots(host);
 renderRoomBar(host);
}
function fitPlan(){
 var host=$('#floorHome');if(!host)return;
 var card=host.closest('.mapcard');if(!card)return;
 if(host.classList.contains('imgmode')){host.style.setProperty('--ps','1');placeLabels(host,card);if(typeof resolveDots==='function')resolveDots(host);return}
 var cw=card.clientWidth-16, ch=card.clientHeight-56;
 if(cw<40||ch<40)return;
 host.style.setProperty('--ps','1');
 var r=host.getBoundingClientRect();
 if(!r.width||!r.height)return;
 var s=Math.min(cw/r.width,ch/r.height);
 s=Math.max(.18,Math.min(s,1));
 host.style.setProperty('--ps',String(s));
 var r2=host.getBoundingClientRect();
 if(r2.width&&r2.height){
  s=Math.max(.18,Math.min(s*Math.min(cw/r2.width,ch/r2.height)*0.99,1));
  host.style.setProperty('--ps',String(s));
 }
 placeLabels(host,card);
}
function placeLabels(host,card){
 var layer=card.querySelector('.plabels');
 if(!layer){layer=document.createElement('div');layer.className='plabels';card.appendChild(layer)}
 var nm=card.querySelector('.mnames');
 if(!nm){nm=document.createElement('div');nm.className='mnames';card.appendChild(nm)}
 nm.innerHTML=S.agents.map(function(a){var st=STATUS[a.status]||STATUS.available;return '<span><i style="background:'+st.c+'"></i>'+esc(a.name)+'</span>'}).join('');
 var leg=card.querySelector('.mlegend');
 if(!leg){leg=document.createElement('div');leg.className='mlegend';card.appendChild(leg)}
 leg.innerHTML=ZONE_ORDER.map(function(id){var d=dept(id);return '<span><i style="background:'+d.color+'"></i>'+esc(d.name)+'</span>'}).join('');
 var cr=card.getBoundingClientRect();
 var zoom=host.dataset.zoom;
 ZONE_ORDER.forEach(function(id){
  var z=host.querySelector('[data-zone="'+id+'"]');if(!z)return;
  var d=dept(id);var r=z.getBoundingClientRect();
  var el=layer.querySelector('[data-l="'+id+'"]');
  if(!el){el=document.createElement('div');el.className='plabel';el.dataset.l=id;layer.appendChild(el)}
  el.innerHTML='<i style="background:'+d.color+'"></i>'+esc(d.name);
  if(zoom){el.style.display='none';return}
  el.style.display='flex';
  var mob=window.innerWidth<=820;
  var imgm=host.classList.contains('imgmode');
  var lx=r.left-cr.left+(mob?6:r.width/2), ly=r.top-cr.top+(mob?8:(imgm?-13:4));
  el.style.transform=mob?'translate(0,-50%)':(imgm?'translate(-50%,0)':'translate(-50%,-100%)');
  var lw=el.offsetWidth||90;
  lx=mob?Math.max(2,Math.min(cr.width-lw-2,lx)):Math.max(lw/2+4,Math.min(cr.width-lw/2-4,lx));
  ly=Math.max(34,Math.min(cr.height-6,ly));
  el.style.left=lx+'px';
  el.style.top=ly+'px';
 });
}
function drawPath(host,x1,y1,x2,y2,pct){
 var svg=host.querySelector('.pathsvg');if(!svg)return;
 var bend=pct?7:34;
 var mx=(x1+x2)/2,my=(y1+y2)/2-bend;
 var p=document.createElementNS('http://www.w3.org/2000/svg','path');
 p.setAttribute('d','M '+x1+' '+y1+' Q '+mx+' '+my+' '+x2+' '+y2);
 svg.appendChild(p);
 for(var i=0;i<3;i++){
  var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('r',pct?'0.9':'2.6');svg.appendChild(c);
  var am=document.createElementNS('http://www.w3.org/2000/svg','animateMotion');
  am.setAttribute('dur','1.25s');am.setAttribute('repeatCount','1');am.setAttribute('begin',(i*0.18)+'s');
  am.setAttribute('path','M '+x1+' '+y1+' Q '+mx+' '+my+' '+x2+' '+y2);
  c.appendChild(am);
  (function(cc){setTimeout(function(){cc.remove()},1500)})(c);
 }
 setTimeout(function(){p.remove()},1500);
}
function moveAgentTo(a,deptId,opts){
 opts=opts||{};
 if(!a||a.dept===deptId){a&&(a.dept=deptId);return}
 var old=a.dept;
 var go=function(){
  var froms=[];
  HOSTS.forEach(function(h){var host=$(h);if(!host)return;var p=posFor(host,a,old);froms.push({host:host,p:p})});
  a.dept=deptId;moving[a.id]=true;activeMoves++;
  HOSTS.forEach(function(h){var host=$(h);if(!host)return;var f=null;for(var i=0;i<froms.length;i++)if(froms[i].host===host)f=froms[i];
   var np=posFor(host,a,deptId);
   if(f&&f.p&&np){
    if(f.p.pct||np.pct)drawPath(host,f.p.x,f.p.y,np.x,np.y,true);
    else drawPath(host,f.p.x+32,f.p.y+17,np.x+32,np.y+17,false);
   }
   updateFloor(host);
   var dot=host.querySelector('.agent-dot[data-agent="'+a.id+'"]');
   if(dot){dot.classList.add('pulse');setTimeout(function(){dot.classList.remove('pulse')},1900)}
  });
  a.lastActive=Date.now();
  if(opts.moves!==false){a.moves=a.moves||[];a.moves.unshift({ts:Date.now(),from:old,to:deptId});if(a.moves.length>8)a.moves.length=8}
  setTimeout(function(){moving[a.id]=false;activeMoves=Math.max(0,activeMoves-1);
   HOSTS.forEach(function(h){var host=$(h);if(!host)return;var dot=host.querySelector('.agent-dot[data-agent="'+a.id+'"]');if(dot)dot.classList.remove('moving');updateFloor(host)});
   if(opts.arrive!==false){toast(a.name+' وصل '+dept(deptId).name)}
  },1250);
  renderLight();
 };
 if(activeMoves>=2){setTimeout(go,1400)}else{go()}
}

/* ================= meeting helpers ================= */
function activeMeeting(){
 var n=Date.now();
 for(var i=0;i<S.meetings.length;i++){var m=S.meetings[i];
  if(m.status==='active'&&n<m.startAt+m.durationMin*MIN)return m}
 return null;
}
function endMeeting(m){
 m.status='done';
 m.summary=m.summary||('انتهى الاجتماع بعد '+m.durationMin+' دقيقة. القرارات: '+m.decisions.join(' — '));
 addEvent('meeting',m.participants[0],'انتهى اجتماع «'+m.title+'» واتسجل ملخصه في مكتبة الاجتماعات',m.participants[0]?agent(m.participants[0]).dept:'meeting');
 m.participants.forEach(function(pid){var a=agent(pid);if(a&&a.status==='meeting'){a.status=a.task?'working':'available';moveAgentTo(a,a.task&&task(a.task)?task(a.task).dept:'waiting')}});
 // create tasks from decisions
 m.decisions.slice(0,2).forEach(function(d,i){
  var t={id:uid('t'),title:'تنفيذ قرار: '+d,project:'p1',dept:i===0?'marketing':'design',assignee:i===0?'a3':'a1',status:'active',progress:0,priority:'high',start:Date.now(),due:Date.now()+2*DAY,note:'مهمة اتولدت من اجتماع «'+m.title+'».',comments:[],files:[],history:[{ts:Date.now(),dept:i===0?'marketing':'design',agent:i===0?'a3':'a1',note:'إنشاء من الاجتماع'}]};
  S.tasks.unshift(t);
  addEvent('create','a4','تم إنشاء مهمة «'+t.title+'» من الاجتماع',t.dept);
 });
 addAlert({sev:'low',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg>',title:'ملخص اجتماع جديد',body:'«'+m.title+'» انتهى واتسجل ملخصه.',task:null});
 renderAll();
}

/* ================= renderers ================= */
var _sig={feed:'',att:'',kpi:''};

function kpi(cls,l,v,c){return '<div class="kpi '+c+'"><b>'+esc(v)+'</b><small>'+esc(l)+'</small></div>'}
function renderKpis(){
 var w=S.agents.filter(function(a){return a.status==='working'||a.status==='reviewing'||a.status==='delivering'}).length;
 var mt=S.agents.filter(function(a){return a.status==='meeting'}).length;
 var late=S.tasks.filter(function(t){return t.status==='late'||t.status==='blocked'}).length;
 var wait=S.tasks.filter(function(t){return t.status==='waiting'}).length;
 var done=S.tasks.filter(function(t){return t.status==='done'}).length;
 var open=S.tasks.filter(function(t){return t.status!=='done'}).length;
 var html=kpi('','وكلاء الشركة',S.agents.length,'g')+
  kpi('b','في اجتماع',mt,'b')+
  kpi('a','مهام مفتوحة',open,'a')+
  kpi('r','متأخرة / معطّلة',late,'r')+
  kpi('','تنتظر مدخلات',wait,'')+
  kpi('g','مكتملة',done,'g');
 var el=$('#kpis');if(el)el.innerHTML=html;
}
function renderFeed(){
 var el=$('#feed');if(!el)return;
 var sig=S.activity.slice(0,30).map(function(e){return e.id}).join(',');
 if(sig===_sig.feed)return;_sig.feed=sig;
 var items=S.activity.slice(0,30);
 el.innerHTML=items.length?items.map(function(e){
  var a=e.agent?agent(e.agent):null;
  var st=a?STATUS[a.status]:null;
  return '<div class="ev"><div class="av" style="--sc:'+(st?st.c:'#94a3b8')+'">'+(a?esc(initials(a.name)):'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg>')+'</div>'+
   '<div class="tx"><b>'+(a?esc(a.name)+' · ':'')+'</b>'+esc(e.text)+
   '<small>'+(EVICON[e.kind]||'•')+' '+fmtTime(e.ts)+' · '+ago(e.ts)+(e.dept?' · '+esc(dept(e.dept).name):'')+'</small></div></div>';
 }).join(''):'<div class="empty">مفيش نشاط لسه. شغّل المحاكاة أو حرّك مهمة.</div>';
}
function renderAttendance(){
 var el=$('#attendance');if(!el)return;
 var sig=S.agents.map(function(a){return a.id+a.status+a.dept+a.task}).join('|');
 if(sig===_sig.att)return;_sig.att=sig;
 el.innerHTML=S.agents.map(function(a){
  var t=a.task?task(a.task):null;
  return '<div class="item" data-agent="'+a.id+'"><div style="display:flex;align-items:center;gap:7px">'+
   (a.status==='stopped'||a.status==='break'?'<span class="offline"></span>':'<span class="online"></span>')+av(a,32)+'</div>'+
   '<div class="tx"><b>'+esc(a.name)+' <span class="muted" style="font-weight:400">· '+esc(a.role)+'</span></b>'+
   '<small>'+esc(dept(a.dept).name)+' · '+(t?esc(t.title):'مفيش مهمة')+'</small></div>'+
   pill(a.status)+'<small class="muted" style="margin-inline-start:6px">'+ago(a.lastActive)+'</small></div>';
 }).join('');
 var c=$('#attCount');if(c)c.textContent=S.agents.filter(function(a){return a.status!=='stopped'}).length+'/'+S.agents.length;
}
function renderLate(){
 var el=$('#lateList');if(!el)return;
 var items=S.tasks.filter(function(t){return t.status==='late'||t.status==='blocked'});
 var need=S.agents.filter(function(a){return a.status==='needs_manager'||a.status==='blocked'});
 var c=$('#lateCount');if(c)c.textContent=items.length+need.length;
 var html=items.map(function(t){
  return '<div class="item" data-task-open="'+t.id+'"><span style="font-size:15px">'+(t.status==='blocked'?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>')+'</span>'+
   '<div class="tx"><b>'+esc(t.title)+'</b><small>'+esc(dept(t.dept).name)+' · '+esc(t.note||dueIn(t.due))+'</small></div>'+tpill(t.status)+'</div>';
 }).join('');
 html+=need.map(function(a){return '<div class="item" data-agent="'+a.id+'"><span style="font-size:15px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg></span><div class="tx"><b>'+esc(a.name)+'</b><small>'+esc(a.role)+' محتاج تدخل المدير</small></div>'+pill(a.status)+'</div>'}).join('');
 el.innerHTML=html||'<div class="empty">مفيش عوائق ولا تأخير دلوقتي <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/><path d="M18 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/></svg></div>';
}
function projCard(p){
 var st=PST[p.status]||PST.active;
 var ts=S.tasks.filter(function(t){return t.project===p.id});
 var late=ts.filter(function(t){return t.status==='late'||t.status==='blocked'}).length;
 var owner=agent(p.owner);
 return '<div class="proj" style="border-top-color:'+st.c+'">'+
  '<div class="row" style="gap:6px"><h4 class="grow">'+esc(p.name)+'</h4><span class="pill" style="background:'+st.c+'22;color:'+st.c+'">'+st.l+'</span></div>'+
  '<div class="meta"><span>'+esc(dept(p.dept).name)+'</span><span>المسؤول: '+esc(owner?owner.name:'—')+'</span><span>'+ts.length+' مهمة</span>'+(late?'<span style="color:#b91c1c">'+late+' متأخرة</span>':'')+'</div>'+
  '<div class="pbar '+(p.status==='late'?'r':p.status==='done'?'g':'')+'"><i style="width:'+p.progress+'%"></i></div>'+
  '<div class="row" style="justify-content:space-between"><small class="muted">المرحلة: '+esc(p.stage)+' · '+p.progress+'%</small><small class="muted">'+ago(p.updatedAt)+'</small></div>'+
  '<button class="btn solid sm" data-project="'+p.id+'">فتح المشروع</button></div>';
}
function renderProjects(){
 var h=S.projects.map(projCard).join('');
 ['#projGrid','#projGrid2'].forEach(function(s){var el=$(s);if(el)el.innerHTML=h});
}
function renderAgentsList(){
 var el=$('#agentsList');if(!el)return;
 var f=S.filters;
 var list=S.agents.filter(function(a){return (f.status==='all'||a.status===f.status)&&(f.dept==='all'||a.dept===f.dept)});
 var note=$('#agentsFilterNote');
 if(note)note.textContent=(f.status==='all'&&f.dept==='all')?'كل الـ Agents':('فلتر: '+(f.status==='all'?'كل الحالات':STATUS[f.status].label)+' · '+(f.dept==='all'?'كل الأقسام':dept(f.dept).name));
 el.innerHTML=list.length?list.map(function(a){
  var t=a.task?task(a.task):null;
  return '<div class="item" data-agent="'+a.id+'">'+av(a,36)+
   '<div class="tx"><b>'+esc(a.name)+' · '+esc(a.role)+'</b><small>'+esc(dept(a.dept).name)+' · '+(t?esc(t.title)+' ('+t.progress+'%)':'مفيش مهمة حالية')+' · آخر ظهور '+ago(a.lastActive)+'</small></div>'+
   '<div style="min-width:100px">'+(t?'<div class="pbar" style="height:6px"><i style="width:'+t.progress+'%"></i></div>':'')+'</div>'+pill(a.status)+'</div>';
 }).join(''):'<div class="empty">مفيش Agents مطابقين للفلتر.</div>';
}
function renderDeptGrid(){
 var el=$('#deptGrid');if(!el)return;
 el.innerHTML=DEPTS.map(function(d){
  var ags=S.agents.filter(function(a){return a.dept===d.id});
  var tks=S.tasks.filter(function(t){return t.dept===d.id});
  var late=tks.filter(function(t){return t.status==='late'||t.status==='blocked'}).length;
  return '<div class="proj" style="border-top-color:'+d.color+'" data-dept-open="'+d.id+'">'+
   '<div class="row" style="gap:6px"><h4 class="grow">'+d.icon+' '+esc(d.name)+'</h4><span class="muted">'+ags.length+' <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg></span></div>'+
   '<div class="muted">'+esc(d.desc)+'</div>'+
   '<div class="meta"><span>مهام: '+tks.length+'</span><span>متأخرة: '+late+'</span><span>مفتوحة: '+tks.filter(function(t){return t.status!=='done'}).length+'</span></div>'+
   '<button class="btn sm" data-dept-open="'+d.id+'">فتح القسم</button></div>';
 }).join('');
}

function renderMeetings(){
 var box=$('#meetNow');
 if(box){
  var m=activeMeeting();
  var html='';
  if(m){
   var left=Math.max(0,m.startAt+m.durationMin*MIN-Date.now());
   html+='<div class="card" style="border-inline-start:5px solid var(--blue)"><h3><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg> اجتماع جاري <span class="n">مباشر</span></h3>'+
    '<b style="font-size:15px">'+esc(m.title)+'</b>'+
    '<div class="kv"><span>المشاركين</span><b>'+m.participants.map(function(p){var a=agent(p);return a?esc(a.name):''}).join(' · ')+'</b></div>'+
    '<div class="kv"><span>بدأ</span><b>'+fmtTime(m.startAt)+'</b></div>'+
    '<div class="kv"><span>الوقت المتبقي</span><b id="mcount">'+Math.floor(left/MIN)+' دقيقة</b></div>'+
    '<div class="kv" style="align-items:flex-start"><span>قرارات مطلوبة</span><b style="text-align:start">'+m.decisions.map(function(d){return '• '+esc(d)}).join('<br>')+'</b></div>'+
    '<div class="row" style="margin-top:9px"><button class="btn solid sm" data-endmeet="'+m.id+'">إنهاء الاجتماع وتوليد المهام</button></div></div>';
  } else {
   html+='<div class="empty">مفيش اجتماع شغال الآن. المحاكاة بتنظّم اجتماع كل فترة.</div>';
  }
  box.innerHTML=html;
 }
 var lib=$('#meetLib');
 if(lib)lib.innerHTML=S.meetings.filter(function(x){return x.status==='done'}).map(function(x){
  return '<div class="item"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg></span><div class="tx"><b>'+esc(x.title)+'</b><small>'+fmtFull(x.startAt)+' · '+x.durationMin+' دقيقة · '+x.participants.length+' مشاركين</small><small style="white-space:normal">'+esc(x.summary||'')+'</small></div></div>';
 }).join('')||'<div class="empty">مفيش اجتماعات مسجّلة.</div>';
}
function taskCard(t){
 var a=agent(t.assignee);
 var pr=t.priority==='high'?'pr-high':t.priority==='med'?'pr-med':'pr-low';
 var prl=t.priority==='high'?'عالية':t.priority==='med'?'متوسطة':'منخفضة';
 return '<div class="tcard" data-task="'+t.id+'" style="border-inline-start-color:'+dept(t.dept).color+'">'+
  '<b>'+esc(t.title)+'</b><small>'+(a?esc(a.name):'بدون مسؤول')+' · '+esc(project(t.project)?project(t.project).name:'')+'</small>'+
  '<div class="row" style="gap:4px;margin-top:4px"><span class="pr '+pr+'">'+prl+'</span>'+tpill(t.status)+'<span class="muted" style="font-size:10px">'+t.progress+'%</span></div></div>';
}
function boardHTML(deptIds){
 return deptIds.map(function(id){
  var d=dept(id);
  var tks=S.tasks.filter(function(t){return t.dept===id&&t.status!=='done'});
  return '<div class="col" data-zone="'+id+'" style="border-color:'+d.color+'55"><h4>'+d.icon+' '+esc(d.name)+'<span>'+tks.length+'</span></h4>'+
   (tks.length?tks.map(taskCard).join(''):'<div class="muted" style="font-size:11px;padding:6px">مفيش مهام هنا</div>')+'</div>';
 }).join('');
}
function renderTaskBoard(){
 var el=$('#taskBoard');if(!el)return;
 var others=['manager','waiting','blocked','meeting'];
 el.innerHTML=boardHTML(STAGES)+boardHTML(others);
 var b=$('#dragBoard');if(b)b.innerHTML=boardHTML(ZONE_ORDER);
}
function renderReports(){
 var el=$('#reports');if(!el)return;
 var done=S.tasks.filter(function(t){return t.status==='done'}).length;
 var late=S.tasks.filter(function(t){return t.status==='late'}).length;
 var blocked=S.tasks.filter(function(t){return t.status==='blocked'}).length;
 var perf=DEPTS.map(function(d){
  var tks=S.tasks.filter(function(t){return t.dept===d.id});
  var dn=tks.filter(function(t){return t.status==='done'}).length;
  var pct=tks.length?Math.round((dn+(tks.length-dn)*0.45)/tks.length*100):0;
  return {d:d,pct:pct,n:tks.length};
 });
 el.innerHTML='<div class="kpis">'+kpi('','إجمالي المهام',S.tasks.length,'')+kpi('g','مكتملة',done,'g')+kpi('r','متأخرة',late,'r')+kpi('a','متعطلة',blocked,'a')+'</div>'+
  '<div class="card"><h3><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/></svg> أداء الأقسام (محاكاة)</h3>'+perf.map(function(p){
   return '<div class="stat"><span style="width:112px;font-size:12px">'+p.d.icon+' '+esc(p.d.name)+'</span><div class="b"><i style="width:'+p.pct+'%"></i></div><b style="width:38px;text-align:end">'+p.pct+'%</b></div>';
  }).join('')+'</div>'+
  '<div class="card" style="margin-top:12px"><h3><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> الوقت المتوقع لإنهاء المشاريع</h3>'+S.projects.filter(function(p){return p.status!=='done'}).map(function(p){
   var left=Math.max(0,100-p.progress);var days=Math.max(1,Math.round(left/18));
   return '<div class="kv"><span>'+esc(p.name)+'</span><b>~'+days+' يوم ('+p.progress+'%)</b></div>';
  }).join('')+'</div>'+
  '<div class="card" style="margin-top:12px"><h3><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 5v6h-6"/></svg> معدل التسليم (محاكاة)</h3>'+
  '<div class="kv"><span>مهام اتسلّمت في الجلسة</span><b>'+S.tasks.filter(function(t){return t.status==='done'}).length+'</b></div>'+
  '<div class="kv"><span>عدد التحركات بين الأقسام</span><b>'+(S.moves||0)+'</b></div>'+
  '<div class="kv"><span>اجتماعات مسجّلة</span><b>'+S.meetings.length+'</b></div></div>';
}
function renderAuditFull(){
 var el=$('#auditFull');if(!el)return;
 el.innerHTML=S.activity.map(function(e){
  var a=e.agent?agent(e.agent):null;
  return '<div class="ev"><div class="av" style="--sc:'+(a?STATUS[a.status].c:'#94a3b8')+'">'+(a?esc(initials(a.name)):'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg>')+'</div>'+
   '<div class="tx"><b>'+(a?esc(a.name):'النظام')+'</b> '+esc(e.text)+'<small>'+(EVICON[e.kind]||'•')+' '+fmtFull(e.ts)+(e.dept?' · '+esc(dept(e.dept).name):'')+'</small></div></div>';
 }).join('')||'<div class="empty">السجل فاضي.</div>';
}
function renderBell(){
 var unread=S.alerts.filter(function(a){return !a.read&&!a.ignored}).length;
 var c=$('#bellCount');if(c){c.textContent=unread;c.classList.toggle('hide',unread===0)}
}
function renderHeaderInfo(){
 var el=$('#lastUpd');if(el)el.textContent=fmtTime(S.updatedAt);
 var nt=$('#navTasks');if(nt)nt.textContent=S.tasks.filter(function(t){return t.status!=='done'}).length;
 var sb=$('#btnSim');if(sb)sb.innerHTML=(SIM.running?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v16M16 4v16"/></svg> إيقاف المحاكاة':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l13 8-13 8V4Z"/></svg> تشغيل المحاكاة');
}
function renderMobileAgents(){
 ['#mobAgentsHome','#mobAgentsMap'].forEach(function(sel){
  var el=$(sel);if(!el)return;
  el.innerHTML=DEPTS.filter(function(d){return S.agents.some(function(a){return a.dept===d.id})}).map(function(d){
   var ags=S.agents.filter(function(a){return a.dept===d.id});
   var tks=S.tasks.filter(function(t){return t.dept===d.id&&t.status!=='done'});
   return '<div style="margin-bottom:10px"><div class="row" style="gap:6px;margin-bottom:5px"><b style="font-size:12px">'+d.icon+' '+esc(d.name)+'</b><span class="dmuted">'+ags.length+' <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg> · '+tks.length+' مهمة</span></div>'+
    ags.map(function(a){var t=a.task?task(a.task):null;
     return '<div class="item" data-agent="'+a.id+'" style="background:#16233a;border-color:#23324b;color:#eaf0f8;margin-bottom:5px">'+av(a,32)+
      '<div class="tx"><b style="color:#fff">'+esc(a.name)+' · '+esc(a.role)+'</b><small style="color:#93a2bb">'+(t?esc(t.title):'مفيش مهمة')+'</small></div>'+pill(a.status)+'</div>'}).join('')+
    (tks.length?'<div style="display:flex;gap:5px;flex-wrap:wrap">'+tks.slice(0,4).map(chipHTML).join('')+'</div>':'')+'</div>';
  }).join('');
 });
}

/* ================= legacy tabs <-> simulation bridge ================= */
function simBlock(host,html){
 if(!host)return;
 if(host.querySelector('[data-sim-block]'))return;
 host.insertAdjacentHTML('afterbegin','<div data-sim-block="1">'+html+'</div>');
}
function hideEmpty(el,re){
 if(!el)return;
 var t=(el.textContent||'').trim();
 el.style.display=re.test(t)?'none':'';
}
function legacyEmptyPass(){
 var pairs=[['#deptcards',1],['#gmsum',0],['#actlog',0],['#meetlib',0]];
 pairs.forEach(function(p){
  var el=$(p[0]);if(!el)return;
  var t=(el.textContent||'').trim();
  var empty=p[1]?(t===''):(t===''||t.indexOf('لا يوجد ملخص')===0||t.indexOf('مفيش نشاط مسجل')===0||t.indexOf('مفيش اجتماعات مسجلة')===0);
  el.style.display=empty?'none':'';
 });
}
function watchLegacyEmpty(){
 if(window.__legacyWatch)return;window.__legacyWatch=1;
 legacyEmptyPass();
 setInterval(legacyEmptyPass,700);
 [['#deptcards'],['#gmsum'],['#actlog'],['#meetlib']].forEach(function(p){
  var el=$(p[0]);if(!el)return;
  try{new MutationObserver(legacyEmptyPass).observe(el,{childList:true,subtree:true,characterData:true})}catch(e){}
 });
}
function syncLegacy(){
 watchLegacyEmpty();
 var tag='<span class="tag" style="background:#ffcb2f;color:#2a1d00">محاكاة</span>';
 var dc=$('#deptcards-sim');
 if(dc){
  dc.innerHTML=DEPTS.map(function(d){
   var ags=S.agents.filter(function(a){return a.dept===d.id});
   var tks=S.tasks.filter(function(t){return t.dept===d.id});
   var late=tks.filter(function(t){return t.status==='late'||t.status==='blocked'}).length;
   return '<div class="card" style="border-inline-start:4px solid '+d.color+'"><b>'+d.icon+' '+esc(d.name)+'</b> '+tag+
    '<br><small>'+esc(d.desc)+'</small><br><small>وكلاء: '+ags.length+' · مهام: '+tks.length+' · متأخرة: '+late+'</small>'+
    '<br><small>'+ags.map(function(a){return esc(a.name)}).join(' · ')+'</small></div>';
  }).join('');
 }
 hideEmpty($('#deptcards'),/^\s*$/);
 var open=S.tasks.filter(function(t){return t.status!=='done'});
 var lateT=open.filter(function(t){return t.status==='late'||t.status==='blocked'});
 var awaiting=S.tasks.filter(function(t){return t.status==='waiting'&&t.dept==='manager'});
 var need=S.agents.filter(function(a){return a.status==='needs_manager'||a.status==='blocked'});
 var perf=DEPTS.slice(0,5).map(function(d){
  var tks=S.tasks.filter(function(t){return t.dept===d.id});
  var dn=tks.filter(function(t){return t.status==='done'}).length;
  var pct=tks.length?Math.round(dn/tks.length*100):0;
  return esc(d.name)+' '+pct+'%';
 }).join(' · ');
 var gs=$('#gmsum-sim');
 if(gs)gs.innerHTML='<div class="card" style="border-inline-start:4px solid #ffcb2f">'+tag+
   ' <b>ملخص المدير العام (محاكاة)</b><br>الوكلاء: '+S.agents.length+' · مهام مفتوحة: '+open.length+
   ' · متأخرة/معطلة: '+lateT.length+' · تحتاج تدخل: '+need.length+' · اجتماعات مسجّلة: '+S.meetings.length+
   '<br>مستني اعتمادك: '+(awaiting.length?esc(awaiting[0].title):'مفيش')+
   '<br>أهم عائق: '+(lateT.length?esc(lateT[0].title):'مفيش')+
   '<br>أداء الأقسام (مكتمل): '+perf+'</div>';
 hideEmpty($('#gmsum'),/لا يوجد ملخص/);
 var al=$('#actlog-sim');
 if(al)al.innerHTML=S.activity.slice(0,8).map(function(e){
   var a=e.agent?agent(e.agent):null;
   return '<div>'+tag+' <small>'+fmtTime(e.ts)+'</small><b>'+(a?esc(a.name):'النظام')+':</b> '+esc(e.text)+'</div>';
  }).join('');
 hideEmpty($('#actlog'),/مفيش نشاط مسجل/);
 var ml=$('#meetlib-sim');
 if(ml)ml.innerHTML=S.meetings.slice(0,6).map(function(m){
   return '<div class="card">'+tag+' <b>'+esc(m.title)+'</b> '+(m.status==='active'?'<span class="tag run">شغال دلوقتي</span>':'<span class="tag done">خلّص</span>')+
    '<br><small>'+fmtFull(m.startAt)+' · '+m.durationMin+' دقيقة · '+m.participants.length+' مشاركين</small>'+
    (m.decisions&&m.decisions.length?'<br><small>قرارات: '+m.decisions.map(esc).join(' — ')+'</small>':'')+
    (m.summary?'<br><small>'+esc(m.summary)+'</small>':'')+'</div>';
  }).join('');
 hideEmpty($('#meetlib'),/مفيش اجتماعات مسجلة/);
 var lg=$('#log-sim');
 if(lg)lg.innerHTML=S.activity.slice(0,12).map(function(e){
   var a=e.agent?agent(e.agent):null;
   return '<div>'+tag+' <small>'+fmtFull(e.ts)+'</small><b>'+(a?esc(a.name):'النظام')+':</b> '+esc(e.text)+'</div>';
  }).join('');
}
function renderAll(){
 if(!S)return;
 HOSTS.forEach(function(h){var host=$(h);if(host)updateFloor(host)});
 renderMobileAgents();renderKpis();renderFeed();renderAttendance();renderLate();
 renderProjects();renderAgentsList();renderDeptGrid();renderMeetings();renderTaskBoard();
 renderReports();renderAuditFull();renderBell();renderHeaderInfo();syncLegacy();
 setTimeout(fitPlan,30);
 if($('#v-settings')&&!$('#v-settings').classList.contains('hide'))renderSettings();
 save();
}
function renderLight(){renderKpis();renderFeed();renderAttendance();renderLate();renderHeaderInfo();renderBell();renderProjects()}

/* ================= panels ================= */
var openStack=[];
function closePanel(){
 openStack.forEach(function(e){e.classList.remove('on');setTimeout(function(){if(e.parentNode)e.remove()},320)});
 openStack=[];$('#scrim').classList.remove('on');document.body.style.overflow='';
}
function openPanel(title,bodyHTML,footHTML,kind){
 closePanel();
 var mob=window.matchMedia('(max-width:820px)').matches;
 var el=document.createElement('div');
 if(kind==='modal'){
  el.className='modal';
  el.innerHTML='<div class="mbox"><div class="mhead"><b>'+title+'</b><button class="x" data-close>×</button></div><div class="mbody">'+bodyHTML+'</div>'+(footHTML?'<div class="mfoot">'+footHTML+'</div>':'')+'</div>';
 }else if(mob){
  el.className='sheet';
  el.innerHTML='<div class="dhead"><b>'+title+'</b><button class="x" data-close>×</button></div><div class="dbody">'+bodyHTML+'</div>'+(footHTML?'<div class="dhead" style="border-top:1px solid var(--line);border-bottom:0;flex-wrap:wrap;gap:7px">'+footHTML+'</div>':'');
 }else{
  el.className='drawer';
  el.innerHTML='<div class="dhead"><b>'+title+'</b><button class="x" data-close>×</button></div><div class="dbody">'+bodyHTML+'</div>'+(footHTML?'<div class="dhead" style="border-top:1px solid var(--line);border-bottom:0;flex-wrap:wrap;gap:7px">'+footHTML+'</div>':'');
 }
 $('#overlayHost').appendChild(el);
 void el.offsetHeight;el.classList.add('on');
 $('#scrim').classList.add('on');document.body.style.overflow='hidden';
 openStack=[el];return el;
}
function confirmDlg(title,body,onYes,yesLabel){
 var el=openPanel(title,'<p style="font-size:13px">'+esc(body)+'</p>','<button class="btn danger" id="cfYes">'+esc(yesLabel||'تأكيد')+'</button><button class="btn" data-close>إلغاء</button>','modal');
 var y=el.querySelector('#cfYes');
 if(y)y.onclick=function(){closePanel();onYes()};
}

/* ================= agent drawer ================= */
function openAgent(id){
 var a=agent(id);if(!a)return;
 var t=a.task?task(a.task):null;
 var nxt=a.next?task(a.next):null;
 var tks=S.tasks.filter(function(x){return x.assignee===id});
 var done=tks.filter(function(x){return x.status==='done'});
 var open=tks.filter(function(x){return x.status!=='done'});
 var body='<div class="row" style="gap:10px;margin-bottom:10px">'+av(a,52)+
  '<div class="grow"><b style="font-size:15px">'+esc(a.name)+'</b><div class="muted">'+esc(a.role)+' · '+esc(dept(a.dept).name)+'</div>'+pill(a.status)+'</div></div>'+
  '<div class="kv"><span>القسم الحالي</span><b>'+esc(dept(a.dept).name)+'</b></div>'+
  '<div class="kv"><span>الحالة الحالية</span><b>'+STATUS[a.status].label+'</b></div>'+
  '<div class="kv"><span>المهمة الحالية</span><b>'+(t?esc(t.title):'مفيش')+'</b></div>'+
  (t?'<div class="kv"><span>وصف المهمة</span><b style="text-align:start;max-width:60%">'+esc(t.note||'—')+'</b></div>'+
   '<div class="kv"><span>نسبة الإنجاز</span><b>'+t.progress+'%</b></div>'+
   '<div style="margin:6px 0 10px"><div class="pbar"><i style="width:'+t.progress+'%"></i></div></div>'+
   '<div class="kv"><span>وقت بدء المهمة</span><b>'+fmtFull(t.start)+'</b></div>':'')+
  '<div class="kv"><span>آخر نشاط</span><b>'+ago(a.lastActive)+'</b></div>'+
  '<div class="kv"><span>المهمة التالية</span><b>'+(nxt?esc(nxt.title):'—')+'</b></div>'+
  '<div class="kv"><span>مهام سلّمها</span><b>'+a.delivered+'</b></div>'+
  '<div class="kv"><span>مهام ينتظرها</span><b>'+a.waiting+'</b></div>'+
  '<div class="kv"><span>اجتماعات اليوم</span><b>'+a.meetings+'</b></div>'+
  '<div class="kv"><span>مهام مفتوحة الآن</span><b>'+open.length+'</b></div>'+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 5v6h-6"/></svg> سجل تحركاته بين الأقسام</h4>'+
  ((a.moves&&a.moves.length)?'<div class="tl">'+a.moves.map(function(m){
    return '<div class="t">'+esc(dept(m.from).name)+' ← '+esc(dept(m.to).name)+'<small>'+fmtFull(m.ts)+'</small></div>'}).join('')+'</div>'
   :'<div class="empty">لسه مفيش تحركات مسجّلة.</div>')+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></svg> المهام المسندة له</h4>'+
  (tks.length?tks.map(function(x){return '<div class="item" data-task-open="'+x.id+'"><div class="tx"><b>'+esc(x.title)+'</b><small>'+esc(dept(x.dept).name)+' · '+x.progress+'%</small></div>'+tpill(x.status)+'</div>'}).join(''):'<div class="empty">مفيش مهام.</div>')+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h4M12 17h8"/><circle cx="15" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg> إجراءات</h4>'+
  '<div class="row" style="gap:6px">'+
   (t?'<button class="btn sm solid" data-open-task="'+t.id+'">فتح المهمة</button>':'<button class="btn sm" disabled>مفيش مهمة</button>')+
   '<button class="btn sm" data-ask-review="'+a.id+'">طلب مراجعة</button>'+
   (t?'<button class="btn sm" data-stop-task="'+a.id+'">إيقاف المهمة</button>':'')+
   (t?'<button class="btn sm" data-resume-task="'+a.id+'">إعادة تشغيل المهمة</button>':'')+
  '</div>'+
  '<div class="field" style="margin-top:10px"><label>تغيير الحالة</label><div class="row" style="gap:5px">'+
   Object.keys(STATUS).map(function(k){return '<button class="tab '+(a.status===k?'on':'')+'" data-set-status="'+a.id+'|'+k+'">'+STATUS[k].label+'</button>'}).join('')+'</div></div>'+
  '<div class="field" style="margin-top:8px"><label>نقل إلى قسم آخر</label><select data-move-agent="'+a.id+'">'+
   DEPTS.map(function(d){return '<option value="'+d.id+'" '+(a.dept===d.id?'selected':'')+'>'+d.icon+' '+d.name+'</option>'}).join('')+'</select></div>'+
  '<div class="field" style="margin-top:8px"><label>إرسال رسالة (داخل المحاكاة فقط — مش بتتبعت لأي حد)</label>'+
   '<div class="row" style="gap:6px"><input id="msgIn" placeholder="اكتب رسالة للـ Agent..."><button class="btn sm solid" data-send-msg="'+a.id+'">إرسال</button></div></div>';
 openPanel('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg> '+esc(a.name)+' — ملف الـ Agent',body,'<div class="row" style="gap:6px;flex-wrap:wrap">'+
  (t?'<button class="btn sm solid" data-open-task="'+t.id+'">فتح المهمة</button>':'')+
  '<button class="btn sm" data-ask-review="'+a.id+'">طلب مراجعة</button>'+
  (t?'<button class="btn sm" data-stop-task="'+a.id+'">إيقاف</button>':'')+
  (t?'<button class="btn sm" data-resume-task="'+a.id+'">إعادة تشغيل</button>':'')+
  '<button class="btn sm" data-close>إغلاق</button></div>');
}

/* ================= dept drawer ================= */
var deptFilter='all';
function openDept(id){
 var d=dept(id);
 var ags=S.agents.filter(function(a){return a.dept===id});
 var all=S.tasks.filter(function(t){return t.dept===id});
 var f=deptFilter;
 var list=all.filter(function(t){
  if(f==='all')return true;
  if(f==='active')return t.status==='active';
  if(f==='late')return t.status==='late'||t.status==='blocked';
  if(f==='review')return t.status==='reviewing';
  if(f==='done')return t.status==='done';
  return true;
 });
 var recent=all.filter(function(t){return t.history&&t.history.length>1}).slice(0,4);
 var body='<div class="row" style="gap:9px;margin-bottom:9px"><span style="font-size:22px">'+d.icon+'</span><div class="grow"><b style="font-size:15px">'+esc(d.name)+'</b><div class="muted">'+esc(d.desc)+'</div></div></div>'+
  '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">'+kpi('','Agents',ags.length,'')+kpi('a','مهام نشطة',all.filter(function(t){return t.status!=='done'}).length,'a')+kpi('r','متأخرة',all.filter(function(t){return t.status==='late'||t.status==='blocked'}).length,'r')+'</div>'+
  '<h4 style="margin:10px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M17 4.5a3 3 0 0 1 0 6"/><path d="M18 20c0-2.6-1-4.7-2.6-5.7"/></svg> الموجودون الآن</h4>'+
  (ags.length?ags.map(function(a){return '<div class="item" data-agent="'+a.id+'">'+av(a,30)+'<div class="tx"><b>'+esc(a.name)+'</b><small>'+esc(a.role)+'</small></div>'+pill(a.status)+'</div>'}).join(''):'<div class="empty">مفيش حد هنا دلوقتي.</div>')+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg> المهام في القسم</h4>'+
  '<div class="tabs">'+[['all','الكل'],['active','نشطة'],['late','متأخرة'],['review','تحتاج مراجعة'],['done','مكتملة']].map(function(x){
    return '<button class="tab '+(f===x[0]?'on':'')+'" data-dept-filter="'+x[0]+'|'+id+'">'+x[1]+'</button>'}).join('')+'</div>'+
  (list.length?list.map(function(t){
    return '<div class="tcard" data-task="'+t.id+'" style="border-inline-start-color:'+d.color+'"><b>'+esc(t.title)+'</b><small>'+esc(agent(t.assignee)?agent(t.assignee).name:'—')+' · '+t.progress+'%</small><div class="row" style="gap:4px;margin-top:3px">'+tpill(t.status)+'<span class="muted" style="font-size:10px">'+dueIn(t.due)+'</span></div></div>'}).join('')
   :'<div class="empty">مفيش مهام مطابقة للفلتر.</div>')+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10m0 0 4-4m-4 4-4-4"/><path d="M4 18h16"/></svg> وصل حديثًا / <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9m0 0 4 4m-4-4-4 4"/><path d="M4 5h16"/></svg> اتسلّم من القسم</h4>'+
  (recent.length?recent.map(function(t){
    var h=t.history[t.history.length-1];
    return '<div class="item" data-task-open="'+t.id+'"><div class="tx"><b>'+esc(t.title)+'</b><small>'+esc(h.note||'')+' · '+fmtFull(h.ts)+'</small></div></div>'}).join('')
   :'<div class="empty">مفيش انتقالات مسجّلة للقسم.</div>')+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> آخر نشاط للقسم</h4>'+
  (function(){var ev=S.activity.filter(function(e){return e.dept===id}).slice(0,3);
    return ev.length?ev.map(function(e){return '<div class="item"><div class="tx"><b>'+esc(e.text)+'</b><small>'+ago(e.ts)+'</small></div></div>'}).join(''):'<div class="empty">مفيش نشاط.</div>'})();
 openPanel(d.icon+' '+esc(d.name),body,'<button class="btn" data-close>إغلاق</button>');
}

/* ================= task modal ================= */
function openTask(id){
 var t=task(id);if(!t)return;
 var a=agent(t.assignee);var p=project(t.project);
 var idx=STAGES.indexOf(t.dept);
 var prev=idx>0?dept(STAGES[idx-1]).name:'—';
 var next=idx>=0&&idx<STAGES.length-1?dept(STAGES[idx+1]).name:(idx===STAGES.length-1?'انتهى المسار':'—');
 var body='<div class="row" style="gap:8px;margin-bottom:8px"><b style="font-size:15px" class="grow">'+esc(t.title)+'</b>'+tpill(t.status)+'</div>'+
  '<div class="kv"><span>المشروع</span><b>'+esc(p?p.name:'—')+'</b></div>'+
  '<div class="kv"><span>الـ Agent المسؤول</span><b>'+(a?esc(a.name)+' — '+esc(a.role):'—')+'</b></div>'+
  '<div class="kv"><span>الحالة</span><b>'+TSTAT[t.status].label+'</b></div>'+
  '<div class="kv"><span>نسبة الإنجاز</span><b>'+t.progress+'%</b></div>'+
  '<div style="margin:6px 0 10px"><div class="pbar"><i style="width:'+t.progress+'%"></i></div></div>'+
  '<div class="kv"><span>الأولوية</span><b>'+(t.priority==='high'?'عالية':t.priority==='med'?'متوسطة':'منخفضة')+'</b></div>'+
  '<div class="kv"><span>تاريخ البداية</span><b>'+fmtFull(t.start)+'</b></div>'+
  '<div class="kv"><span>الموعد النهائي</span><b>'+fmtDate(t.due)+' · '+dueIn(t.due)+'</b></div>'+
  '<div class="kv"><span>القسم الحالي</span><b>'+esc(dept(t.dept).name)+'</b></div>'+
  '<div class="kv"><span>القسم السابق</span><b>'+esc(prev)+'</b></div>'+
  '<div class="kv"><span>القسم التالي</span><b>'+esc(next)+'</b></div>'+
  '<div class="kv"><span>آخر تحديث</span><b>'+ago(t.updatedAt)+'</b></div>'+
  (t.note?'<div class="kv"><span>ملاحظات</span><b style="text-align:start;max-width:62%">'+esc(t.note)+'</b></div>':'')+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg> خط زمني للمهمة</h4>'+
  '<div class="tl">'+(t.history||[]).map(function(h){
    return '<div class="t">'+esc(h.note||'انتقال')+'<small>'+fmtFull(h.ts)+' · '+esc(dept(h.dept).name)+(h.agent&&agent(h.agent)?' · '+esc(agent(h.agent).name):'')+'</small></div>'}).join('')+
   '<div class="t">الموعد النهائي: '+fmtDate(t.due)+(t.due<Date.now()&&t.status!=='done'?' <b style="color:#b91c1c">(متأخرة)</b>':'')+'<small>'+dueIn(t.due)+'</small></div>'+
   (t.status==='done'?'<div class="t"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.5"/></svg> تم الاعتماد والتسليم<small>'+ago(t.updatedAt)+'</small></div>':'')+'</div>'+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg> التعليقات</h4>'+
  ((t.comments&&t.comments.length)?t.comments.map(function(c){return '<div class="item"><div class="tx"><b>'+esc(c.who)+'</b><small style="white-space:normal">'+esc(c.text)+'</small><small>'+fmtFull(c.ts)+'</small></div></div>'}).join(''):'<div class="empty">مفيش تعليقات.</div>')+
  '<div class="row" style="gap:6px;margin-top:7px"><input id="cmtIn" placeholder="أضف تعليق..." style="flex:1;background:#fff;border:1px solid #ddd2bd;border-radius:10px;padding:8px 10px;font-size:13px"><button class="btn sm solid" data-add-comment="'+t.id+'">إضافة</button></div>'+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></svg> الملفات</h4>'+
  ((t.files&&t.files.length)?t.files.map(function(f){return '<div class="kv"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/></svg> '+esc(f.name)+'</span><b>'+esc(f.size||'')+'</b></div>'}).join(''):'<div class="empty">مفيش ملفات مرتبطة.</div>');
 var foot='<select data-move-task="'+t.id+'" style="background:#fff;border:1px solid #ddd2bd;border-radius:10px;padding:7px 9px;font-size:12.5px">'+
   DEPTS.map(function(d){return '<option value="'+d.id+'" '+(t.dept===d.id?'selected':'')+'>نقل إلى: '+d.name+'</option>'}).join('')+'</select>'+
  '<button class="btn sm" data-quick-status="'+t.id+'|active">تنشيط</button>'+
  '<button class="btn sm" data-quick-status="'+t.id+'|reviewing">طلب مراجعة</button>'+
  '<button class="btn sm solid" data-quick-status="'+t.id+'|done">اعتماد</button>';
 openPanel('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg> تفاصيل المهمة',body,foot,'modal');
}

/* ================= project modal ================= */
function openProject(id){
 var p=project(id);if(!p)return;
 var tks=S.tasks.filter(function(t){return t.project===id});
 var owner=agent(p.owner);
 var flow=STAGES.map(function(sid,i){
  var stageTasks=tks.filter(function(t){return t.dept===sid});
  var d=dept(sid);
  var agentsHere={};stageTasks.forEach(function(t){if(t.assignee)agentsHere[t.assignee]=1});
  return '<div class="stat"><span style="width:96px;font-size:12px">'+i+'. '+d.icon+' '+esc(d.name)+'</span>'+
   '<div class="b"><i style="width:'+(stageTasks.length?Math.round(stageTasks.reduce(function(a,t){return a+t.progress},0)/stageTasks.length):0)+'%"></i></div>'+
   '<b style="width:80px;text-align:end;font-size:11px">'+stageTasks.length+' مهمة</b></div>';
 }).join('');
 var body='<div class="row" style="gap:8px;margin-bottom:8px"><b style="font-size:15px" class="grow">'+esc(p.name)+'</b>'+
  '<span class="pill" style="background:'+(PST[p.status]||PST.active).c+'22;color:'+(PST[p.status]||PST.active).c+'">'+(PST[p.status]||PST.active).l+'</span></div>'+
  '<div class="kv"><span>القسم المسؤول</span><b>'+esc(dept(p.dept).name)+'</b></div>'+
  '<div class="kv"><span>الـ Agent المسؤول</span><b>'+(owner?esc(owner.name):'—')+'</b></div>'+
  '<div class="kv"><span>المرحلة الحالية</span><b>'+esc(p.stage)+'</b></div>'+
  '<div class="kv"><span>نسبة الإنجاز</span><b>'+p.progress+'%</b></div>'+
  '<div style="margin:6px 0 10px"><div class="pbar"><i style="width:'+p.progress+'%"></i></div></div>'+
  '<div class="kv"><span>عدد المهام</span><b>'+tks.length+'</b></div>'+
  '<div class="kv"><span>مهام متأخرة</span><b>'+tks.filter(function(t){return t.status==='late'||t.status==='blocked'}).length+'</b></div>'+
  '<div class="kv"><span>آخر تحديث</span><b>'+ago(p.updatedAt)+'</b></div>'+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3Z"/><path d="M9 3v15M15 6v15"/></svg> خط سير المهام بين الأقسام</h4>'+flow+
  '<h4 style="margin:14px 0 6px;font-size:12.5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg> مهام المشروع</h4>'+
  (tks.length?tks.map(function(t){return '<div class="item" data-task-open="'+t.id+'"><div class="tx"><b>'+esc(t.title)+'</b><small>'+esc(dept(t.dept).name)+' · '+(agent(t.assignee)?esc(agent(t.assignee).name):'—')+'</small></div>'+tpill(t.status)+'</div>'}).join(''):'<div class="empty">مفيش مهام.</div>');
 openPanel('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/></svg> '+esc(p.name),body,'<button class="btn" data-close>إغلاق</button>','modal');
}

/* ================= mutations ================= */
function pickAssignee(deptId,exceptId){
 var cands=S.agents.filter(function(a){return a.dept===deptId&&a.id!==exceptId&&a.status!=='meeting'&&a.status!=='break'});
 if(!cands.length)cands=S.agents.filter(function(a){return a.dept===deptId&&a.id!==exceptId});
 if(!cands.length)return null;
 cands.sort(function(x,y){
  var ox=S.tasks.filter(function(t){return t.assignee===x.id&&t.status!=='done'}).length;
  var oy=S.tasks.filter(function(t){return t.assignee===y.id&&t.status!=='done'}).length;
  return ox-oy;
 });
 return cands[0];
}
function moveTaskToDept(taskId,deptId,opts){
 opts=opts||{};
 var t=task(taskId);if(!t||t.dept===deptId)return false;
 var old=t.dept,d=dept(deptId),oldD=dept(old);
 var na=pickAssignee(deptId,t.assignee);
 t.dept=deptId;t.updatedAt=Date.now();
 if(na){
  t.assignee=na.id;na.task=t.id;na.lastActive=Date.now();
  if(deptId==='review')na.status='reviewing';
  else if(deptId==='manager'||deptId==='waiting')na.status='waiting';
  else if(deptId==='blocked')na.status='blocked';
  else na.status='working';
 }
 if(deptId==='review')t.status='reviewing';
 else if(deptId==='manager'||deptId==='waiting')t.status='waiting';
 else if(deptId==='blocked')t.status='blocked';
 else if(deptId==='meeting')t.status='waiting';
 else t.status=(t.status==='blocked'||t.status==='late'||t.status==='waiting')?'active':t.status;
 var oi=STAGES.indexOf(old),ni=STAGES.indexOf(deptId);
 if(oi>-1&&ni>oi)t.progress=clamp(t.progress+15,0,95);
 t.history.push({ts:Date.now(),dept:deptId,agent:t.assignee,note:(opts.manual?'نقل يدوي':'انتقال تلقائي')+' من '+oldD.name+' إلى '+d.name});
 addEvent('handoff',t.assignee||null,'انتقلت مهمة «'+t.title+'» من '+oldD.name+' إلى '+d.name,deptId);
 if(na)moveAgentTo(na,deptId,{arrive:false});
 S.moves=(S.moves||0)+1;
 touch();renderAll();
 if(!opts.silent)toast('تم نقل «'+t.title+'» إلى '+d.name+' · المسؤول: '+(na?na.name:'—'),'ok');
 return true;
}
function setAgentStatus(id,st){
 var a=agent(id);if(!a)return;
 a.status=st;a.lastActive=Date.now();
 addEvent('status',id,'حالة '+a.name+' اتغيّرت إلى «'+STATUS[st].label+'»',a.dept);
 var target=st==='meeting'?'meeting':st==='blocked'?'blocked':st==='break'?'waiting':(a.task&&task(a.task)?task(a.task).dept:a.dept);
 if(target!==a.dept)moveAgentTo(a,target,{arrive:false});
 touch();renderAll();openAgent(id);
 toast('تم تحديث حالة '+a.name,'ok');
}
function approveTask(id){
 var t=task(id);if(!t)return;
 t.status='done';t.progress=100;t.updatedAt=Date.now();
 t.history.push({ts:Date.now(),dept:t.dept,agent:'a4',note:'اعتماد المدير وتسليم المهمة'});
 var a=agent(t.assignee);if(a){a.delivered++;a.task=null;a.status='available'}
 var p=project(t.project);if(p){p.progress=Math.min(100,p.progress+8);p.updatedAt=Date.now()}
 addEvent('approve','a4','اعتمد المدير مهمة «'+t.title+'»',t.dept);
 addAlert({sev:'low',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.5"/></svg>',title:'اعتماد جديد',body:'«'+t.title+'» اتاعتمدت واتسلّمت.',task:id});
 touch();renderAll();
}
function returnTask(id){
 var t=task(id);if(!t)return;
 var i=STAGES.indexOf(t.dept);
 var back=i>0?STAGES[i-1]:'design';
 t.status='active';t.updatedAt=Date.now();
 t.history.push({ts:Date.now(),dept:t.dept,agent:'a4',note:'المدير رجّع المهمة للتعديل'});
 moveTaskToDept(id,back,{silent:true});
 addEvent('note','a4','رجّع المدير «'+t.title+'» إلى '+dept(back).name+' للتعديل',back);
 toast('تم إرجاع المهمة إلى '+dept(back).name,'warn');
 renderAll();
}

/* ================= manager mode ================= */
function openManager(){
 var awaiting=S.tasks.filter(function(t){return t.status==='waiting'&&t.dept==='manager'});
 var blocked=S.tasks.filter(function(t){return t.status==='blocked'});
 var late=S.tasks.filter(function(t){return t.status==='late'});
 var need=S.agents.filter(function(a){return a.status==='needs_manager'||a.status==='blocked'});
 var risky=S.projects.filter(function(p){return p.status==='late'||p.status==='review'});
 var deliv=S.tasks.filter(function(t){return t.status==='done'}).slice(0,4);
 var m=activeMeeting();
 function rows(arr,fn,empty){return arr.length?arr.map(fn).join(''):'<div class="muted" style="font-size:11.5px">'+empty+'</div>'}
 var html='<div class="mgrid">'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> تنتظر موافقة أحمد <span class="n">'+awaiting.length+'</span></h4>'+
   rows(awaiting,function(t){return '<div class="mini"><b class="grow">'+esc(t.title)+'</b><button class="btn sm solid" data-approve="'+t.id+'">اعتماد</button><button class="btn sm" data-return="'+t.id+'">إعادة</button></div>'},'مفيش حاجة مستنية.')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg> أهم العوائق <span class="n">'+blocked.length+'</span></h4>'+
   rows(blocked,function(t){return '<div class="mini"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg></span><div class="grow"><b>'+esc(t.title)+'</b><small>'+esc(t.note||'')+'</small></div><button class="btn sm" data-open-task="'+t.id+'">فتح</button></div>'},'مفيش عوائق.')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> مهام متأخرة <span class="n">'+late.length+'</span></h4>'+
   rows(late,function(t){return '<div class="mini"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div class="grow"><b>'+esc(t.title)+'</b><small>'+dueIn(t.due)+'</small></div><button class="btn sm" data-open-task="'+t.id+'">فتح</button></div>'},'مفيش تأخير.')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg> Agents محتاجين تدخل <span class="n">'+need.length+'</span></h4>'+
   rows(need,function(a){return '<div class="mini"><div class="grow"><b>'+esc(a.name)+'</b><small>'+STATUS[a.status].label+'</small></div><button class="btn sm" data-agent="'+a.id+'">ملفه</button></div>'},'مفيش حد محتاج تدخل.')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/></svg> مشاريع مهددة بالتأخير <span class="n">'+risky.length+'</span></h4>'+
   rows(risky,function(p){return '<div class="mini"><div class="grow"><b>'+esc(p.name)+'</b><small>'+p.progress+'% · '+esc(p.stage)+'</small></div><button class="btn sm" data-project="'+p.id+'">فتح</button></div>'},'كل المشاريع في المسار.')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9m0 0 4 4m-4-4-4 4"/><path d="M4 5h16"/></svg> آخر التسليمات <span class="n">'+deliv.length+'</span></h4>'+
   rows(deliv,function(t){return '<div class="mini"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.5"/></svg></span><div class="grow"><b>'+esc(t.title)+'</b><small>'+ago(t.updatedAt)+'</small></div></div>'},'مفيش تسليمات لسه.')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/></svg> أداء الأقسام</h4>'+
   DEPTS.slice(0,5).map(function(d){
    var tks=S.tasks.filter(function(t){return t.dept===d.id});
    var pct=tks.length?Math.round(tks.filter(function(t){return t.status==='done'}).length/tks.length*100):0;
    return '<div class="stat"><span style="width:92px;font-size:11.5px">'+d.icon+' '+esc(d.name)+'</span><div class="b"><i style="width:'+pct+'%"></i></div><b style="width:34px;text-align:end">'+pct+'%</b></div>'}).join('')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> الوقت المتوقع للإنهاء</h4>'+
   S.projects.filter(function(p){return p.status!=='done'}).map(function(p){
    return '<div class="kv"><span>'+esc(p.name)+'</span><b>~'+Math.max(1,Math.round((100-p.progress)/18))+' يوم</b></div>'}).join('')+'</div>'+
  '<div class="mpanel"><h4><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h4M12 17h8"/><circle cx="15" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg> إجراءات سريعة</h4>'+
   '<div class="qa">'+
    '<button class="btn sm solid" data-mgr-approve>اعتماد مهمة</button>'+
    '<button class="btn sm" data-mgr-return>إعادة مهمة</button>'+
    '<button class="btn sm" data-mgr-assign>تعيين Agent</button>'+
    '<button class="btn sm" data-mgr-priority>تغيير الأولوية</button>'+
    '<button class="btn sm" data-mgr-note>إرسال ملاحظة</button>'+
    '<button class="btn sm" data-mgr-meet>فتح الاجتماع</button>'+
   '</div><div class="muted" style="font-size:11px;margin-top:8px">كل الإجراءات دي بتعدّل بيانات المحاكاة المحلية بس.</div></div>'+
 '</div>';
 var el=document.createElement('div');
 el.className='mgr';el.id='mgrOverlay';
 el.innerHTML='<div class="mhead2"><h2><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg> وضع المدير</h2><span class="simchip">محاكاة</span><span class="spacer"></span>'+
  '<button class="ibtn" id="mgrClose"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg> إغلاق</button></div>'+html;
 $('#overlayHost').appendChild(el);
 el.querySelector('#mgrClose').onclick=function(){el.remove()};
 document.body.style.overflow='hidden';
 var close=function(){el.remove();document.body.style.overflow=''};
 el.addEventListener('click',function(ev){
  var t=ev.target.closest('[data-close-mgr]');if(t)close();
 });
 return el;
}

/* ================= new task ================= */
function openNewTask(){
 var body='<div class="field"><label>اسم المهمة</label><input id="ntTitle" placeholder="مثال: تصميم بانرات الحملة"></div>'+
  '<div class="field"><label>وصف المهمة</label><textarea id="ntDesc" placeholder="المطلوب بالتفصيل..."></textarea></div>'+
  '<div class="two"><div class="field"><label>المشروع</label><select id="ntProj">'+S.projects.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+'</option>'}).join('')+'</select></div>'+
  '<div class="field"><label>الـ Agent المسؤول</label><select id="ntAgent">'+S.agents.map(function(a){return '<option value="'+a.id+'">'+esc(a.name)+' — '+esc(a.role)+'</option>'}).join('')+'</select></div></div>'+
  '<div class="two"><div class="field"><label>القسم الأول</label><select id="ntDept">'+STAGES.map(function(s){return '<option value="'+s+'">'+esc(dept(s).name)+'</option>'}).join('')+'</select></div>'+
  '<div class="field"><label>القسم التالي</label><select id="ntNext">'+STAGES.map(function(s){return '<option value="'+s+'">'+esc(dept(s).name)+'</option>'}).join('')+'</select></div></div>'+
  '<div class="two"><div class="field"><label>الأولوية</label><select id="ntPri"><option value="high">عالية</option><option value="med" selected>متوسطة</option><option value="low">منخفضة</option></select></div>'+
  '<div class="field"><label>الموعد النهائي</label><input id="ntDue" type="date"></div></div>'+
  '<div class="field"><label>الملفات (أسماء فقط — مفيش رفع لأي سيرفر)</label><input id="ntFiles" type="file" multiple></div>'+
  '<div class="field"><label>ملاحظات</label><textarea id="ntNote" placeholder="أي ملاحظات..."></textarea></div>'+
  '<div class="muted" style="font-size:11.5px">المهمة دي هتتضاف لبيانات المحاكاة المحلية على جهازك بس.</div>';
 var el=openPanel('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg> مهمة جديدة',body,'<button class="btn solid" id="ntSave">إنشاء المهمة</button><button class="btn" data-close>إلغاء</button>','modal');
 var saveBtn=el.querySelector('#ntSave');
 saveBtn.onclick=function(){
  if(saveBtn.disabled)return;
  saveBtn.disabled=true;
  var title=(el.querySelector('#ntTitle').value||'').trim();
  if(!title){toast('اكتب اسم المهمة الأول','warn');saveBtn.disabled=false;return}
  var dId=el.querySelector('#ntDept').value;
  var aId=el.querySelector('#ntAgent').value;
  var dueV=el.querySelector('#ntDue').value;
  var due=dueV?new Date(dueV+'T18:00:00').getTime():Date.now()+3*DAY;
  var files=[];var fi=el.querySelector('#ntFiles');
  if(fi&&fi.files)for(var i=0;i<fi.files.length;i++)files.push({name:fi.files[i].name,size:Math.round(fi.files[i].size/1024)+' KB'});
  var t={id:uid('t'),title:title,project:el.querySelector('#ntProj').value,dept:dId,assignee:aId,
   status:'active',progress:0,priority:el.querySelector('#ntPri').value,start:Date.now(),due:due,
   note:(el.querySelector('#ntDesc').value||'')+(el.querySelector('#ntNote').value?' · '+el.querySelector('#ntNote').value:''),
   comments:[],files:files,history:[{ts:Date.now(),dept:dId,agent:aId,note:'إنشاء المهمة بواسطة المدير'}]};
  S.tasks.unshift(t);
  var a=agent(aId);
  if(a){a.task=t.id;a.next=t.id;a.status='working';a.lastActive=Date.now();moveAgentTo(a,dId,{arrive:false})}
  addEvent('create','a4','أحمد أنشأ مهمة جديدة: «'+title+'» في '+dept(dId).name,dId);
  addAlert({sev:'low',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/><path d="M18 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"/></svg>',title:'مهمة جديدة',body:'«'+title+'» اتضافت على '+dept(dId).name,task:t.id});
  S.filters.status='all';S.filters.dept='all';
  [].slice.call(el.querySelectorAll('input,textarea,select')).forEach(function(i){if(i.type!=='file')i.value=''});
  touch();renderAll();el.remove();closePanel();
  [].slice.call(document.querySelectorAll('.modal.on,.sheet.on,.drawer.on')).forEach(function(m){m.remove()});
  var sc=document.getElementById('scrim');if(sc)sc.classList.remove('on');document.body.style.overflow='';
  toast('تم إنشاء «'+title+'» وبدأ الـ Agent شغله','ok');
  setView('tasks');
 };
}

/* ================= alerts ================= */
function openAlerts(){
 var list=S.alerts.filter(function(a){return !a.ignored});
 var body=list.length?list.map(function(a){
  return '<div class="alertrow '+(a.read?'':'unread')+'" style="margin-bottom:8px">'+
   '<div class="ai sev-'+(a.sev==='high'?'high':a.sev==='mid'?'mid':'low')+'">'+a.icon+'</div>'+
   '<div class="grow"><b style="font-size:12.5px">'+esc(a.title)+'</b><div class="muted" style="font-size:11.5px">'+esc(a.body)+'</div>'+
   '<div class="muted" style="font-size:10.5px">'+ago(a.ts)+'</div>'+
   '<div class="row" style="gap:5px;margin-top:6px">'+
    (a.task?'<button class="btn sm" data-open-task="'+a.task+'">فتح</button>':'')+
    '<button class="btn sm" data-alert-read="'+a.id+'">تعيين كمقروء</button>'+
    '<button class="btn sm" data-alert-ignore="'+a.id+'">تجاهل</button>'+
    '<button class="btn sm solid" data-alert-task="'+a.id+'">تحويل إلى مهمة</button>'+
   '</div></div></div>';
 }).join(''):'<div class="empty">مفيش تنبيهات.</div>';
 openPanel('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg> التنبيهات',body,'<button class="btn" data-close>إغلاق</button>');
}

/* ================= settings ================= */
function renderSettings(){
 var el=$('#settings');if(!el)return;
 el.innerHTML='<div class="card"><h3><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg> المحاكاة</h3>'+
  '<div class="field"><label>سرعة المحاكاة</label><div class="row" style="gap:6px">'+
   [[0.5,'بطيئة'],[1,'عادية'],[2,'سريعة']].map(function(x){return '<button class="tab '+(SIM.speed===x[0]?'on':'')+'" data-speed="'+x[0]+'">'+x[1]+' ×'+x[0]+'</button>'}).join('')+'</div></div>'+
  '<div class="row" style="gap:6px"><button class="btn solid sm" id="setStart"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l13 8-13 8V4Z"/></svg> تشغيل</button><button class="btn sm" id="setPause"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v16M16 4v16"/></svg> إيقاف مؤقت</button><button class="btn sm" id="setRestart"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 5v6h-6"/></svg> إعادة تشغيل من البداية</button></div>'+
  '<div class="muted" style="margin-top:8px;font-size:11.5px">إعادة التشغيل بترجّع بيانات المحاكاة الأصلية وتمسح تغييراتك المحلية.</div></div>'+
  '<div class="card" style="margin-top:12px"><h3><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10m0 0 4-4m-4 4-4-4"/><path d="M4 18h16"/></svg> البيانات</h3>'+
  '<div class="kv"><span>مكان الحفظ</span><b>Local Storage على جهازك</b></div>'+
  '<div class="kv"><span>حجم البيانات</span><b>'+Math.round(JSON.stringify(S).length/1024)+' KB</b></div>'+
  '<div class="row" style="gap:6px;margin-top:8px"><button class="btn sm" id="setExport"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10m0 0 4-4m-4 4-4-4"/><path d="M4 18h16"/></svg> تصدير JSON</button><button class="btn sm danger" id="setReset"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg> مسح كل التغييرات</button></div></div>'+
  '<div class="card" style="margin-top:12px"><h3>ℹ عن الصفحة</h3>'+
  '<p class="muted" style="font-size:12px;line-height:1.7">دي <b>معاينة تصميم</b> لغرفة العمليات. الخريطة والـ Agents والمهام والحركة والاجتماعات كلها <b>بيانات تجريبية (Mock)</b> مولّدة في المتصفح، وكل الإجراءات بتعدّل نسخة محلية عندك في الـ Local Storage. الصفحة <b>مش متوصلة</b> بأي حساب أو رقم تاني، ومفيش أي رسالة بتتبعت لحد. البيانات الحقيقية للاستوديو موجودة في تبويب «المكتب القديم» اللي بيقرا <code>events.json</code>.</p></div>';
 el.querySelector('#setStart').onclick=function(){simStart();toast('المحاكاة اشتغلت','ok')};
 el.querySelector('#setPause').onclick=function(){simStop();toast('المحاكاة وقفت مؤقتًا','warn')};
 el.querySelector('#setRestart').onclick=function(){confirmDlg('إعادة تشغيل المحاكاة','هيتم مسح كل تغييراتك المحلية والرجوع للبيانات الأصلية.','resetData','نعم، ابدأ من جديد')};
 el.querySelector('#setExport').onclick=function(){
  var blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ahmed-ops-mock.json';a.click();
  toast('تم تصدير بيانات المحاكاة','ok');
 };
 el.querySelector('#setReset').onclick=function(){confirmDlg('مسح التغييرات','هيتم مسح بيانات المحاكاة المحفوظة عندك والرجوع للأصل.','resetData','امسح')};
}
function resetData(){
 localStorage.removeItem(LSKEY);S=seed();renderAll();toast('رجعت البيانات الأصلية للمحاكاة','ok');
}
function openFilters(){
 var body='<div class="field"><label>حالة الـ Agent</label><div class="tabs">'+
  '<button class="tab '+(S.filters.status==='all'?'on':'')+'" data-filter-status="all">كل الحالات</button>'+
  Object.keys(STATUS).map(function(k){return '<button class="tab '+(S.filters.status===k?'on':'')+'" data-filter-status="'+k+'">'+STATUS[k].label+'</button>'}).join('')+'</div></div>'+
  '<div class="field"><label>القسم</label><div class="tabs">'+
  '<button class="tab '+(S.filters.dept==='all'?'on':'')+'" data-filter-dept="all">كل الأقسام</button>'+
  DEPTS.map(function(d){return '<button class="tab '+(S.filters.dept===d.id?'on':'')+'" data-filter-dept="'+d.id+'">'+d.icon+' '+d.name+'</button>'}).join('')+'</div></div>';
 openPanel('<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h4M12 17h8"/><circle cx="15" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg> الفلاتر',body,'<button class="btn solid" data-close>تم</button>');
}

/* ================= simulation engine ================= */
function simStart(){
 if(SIM.running)return;
 SIM.running=true;S.sim.running=true;S.sim.speed=SIM.speed;
 scheduleTick();renderHeaderInfo();save();
}
function simStop(){
 SIM.running=false;S.sim.running=false;clearTimeout(SIM.timer);renderHeaderInfo();save();
 try{
  [300,900,1600,2600].forEach(function(t){setTimeout(function(){HOSTS.forEach(function(h){var el=$(h);if(el&&el.classList.contains('imgmode'))resolveDots(el)})},t)});
  window.addEventListener('resize',function(){HOSTS.forEach(function(h){var el=$(h);if(el&&el.classList.contains('imgmode'))resolveDots(el)})});
 }catch(e){}
}
function scheduleTick(){
 clearTimeout(SIM.timer);
 if(!SIM.running)return;
 SIM.timer=setTimeout(function(){
  if(!SIM.running)return;
  try{simTick()}catch(e){}
  scheduleTick();
 },Math.round(4200/SIM.speed));
}
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}

function evHandoff(){
 var cands=S.tasks.filter(function(t){var i=STAGES.indexOf(t.dept);return i>=0&&i<4&&(t.status==='active'||t.status==='reviewing')});
 if(!cands.length)return false;
 var t=pick(cands);
 moveTaskToDept(t.id,STAGES[STAGES.indexOf(t.dept)+1],{silent:true});
 toast('تسليم تلقائي: «'+t.title+'» ← '+dept(t.dept).name);
 return true;
}
function evStart(){
 var cands=S.tasks.filter(function(t){return t.status==='waiting'&&t.dept!=='manager'});
 if(!cands.length)return false;
 var t=pick(cands);
 var a=agent(t.assignee);
 if(!a)return false;
 t.status='active';t.progress=clamp(t.progress+10,0,90);t.updatedAt=Date.now();
 a.status='working';a.lastActive=Date.now();a.task=t.id;
 moveAgentTo(a,t.dept,{arrive:false});
 addEvent('work',a.id,a.name+' بدأ شغل على «'+t.title+'»',t.dept);
 return true;
}
function evBlock(){
 var cands=S.tasks.filter(function(t){return t.status==='active'||t.status==='reviewing'});
 if(!cands.length)return false;
 var t=pick(cands);
 t.status='blocked';t.updatedAt=Date.now();
 t.note=t.note||'واقفة بسبب نقص بيانات من القسم السابق.';
 t.history.push({ts:Date.now(),dept:'blocked',agent:t.assignee,note:'توقف بسبب عائق'});
 var a=agent(t.assignee);
 if(a){a.status='blocked';a.lastActive=Date.now();moveAgentTo(a,'blocked',{arrive:false})}
 addEvent('block',t.assignee,'اتوقفت مهمة «'+t.title+'» بسبب نقص بيانات','blocked');
 addAlert({sev:'high',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>',title:'مهمة متعطلة',body:'«'+t.title+'» واقفة بسبب عائق.',task:t.id});
 return true;
}
function evApprove(){
 var cands=S.tasks.filter(function(t){return t.status==='waiting'&&t.dept==='manager'});
 if(!cands.length)return false;
 approveTask(pick(cands).id);
 return true;
}
function evMeeting(){
 if(activeMeeting())return false;
 var avail=S.agents.filter(function(a){return a.status==='working'||a.status==='available'});
 if(avail.length<2)return false;
 var parts=[pick(avail)];
 var rest=avail.filter(function(a){return a.id!==parts[0].id});
 parts.push(pick(rest));
 var titles=['مراجعة أولويات الأسبوع','مزامنة التسويق والتصميم','مراجعة عوائق الإنتاج','خطة إطلاق الحملة'];
 var m={id:uid('m'),title:pick(titles),participants:parts.map(function(a){return a.id}),
  startAt:Date.now(),durationMin:12,status:'active',emergency:false,
  decisions:['تثبيت أولوية المهام المتأخرة','تحديد مسؤول لكل عائق'],summary:''};
 S.meetings.unshift(m);
 parts.forEach(function(a){a.status='meeting';a.meetings++;a.lastActive=Date.now();moveAgentTo(a,'meeting',{arrive:false})});
 addEvent('meeting',parts[0].id,'بدأ اجتماع «'+m.title+'»: '+parts.map(function(a){return a.name}).join(' و '),'meeting');
 addAlert({sev:'low',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',title:'اجتماع جاري',body:'«'+m.title+'» بدأ الآن.',task:null});
 return true;
}
function evBreak(){
 var cands=S.agents.filter(function(a){return a.status==='working'});
 if(!cands.length)return false;
 var a=pick(cands);
 a.status='break';a.lastActive=Date.now();
 moveAgentTo(a,'waiting',{arrive:false});
 addEvent('status',a.id,a.name+' خد استراحة قصيرة','waiting');
 setTimeout(function(){
  var ag=agent(a.id);
  if(ag&&ag.status==='break'){ag.status=ag.task?'working':'available';moveAgentTo(ag,ag.task&&task(ag.task)?task(ag.task).dept:'design',{arrive:false});renderAll()}
 },9000);
 return true;
}
function evNote(){
 var cands=S.agents.filter(function(a){return a.status==='working'||a.status==='reviewing'});
 if(!cands.length)return false;
 var a=pick(cands);var t=a.task?task(a.task):null;
 addEvent('note',a.id,a.name+' أرسل ملاحظة إلى '+dept(a.dept).name+(t?' عن «'+t.title+'»':''),a.dept);
 return true;
}
function checkOverdue(){
 var n=Date.now();
 S.tasks.forEach(function(t){
  if(t.status==='done'||!t.due||t.lateFlag)return;
  if(t.due<n&&n-t.due>HOUR*2){
   t.lateFlag=true;
   if(t.status==='active'||t.status==='reviewing'||t.status==='waiting')t.status='late';
   addAlert({sev:'high',icon:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',title:'مهمة متأخرة',body:'«'+t.title+'» عدّت موعدها النهائي.',task:t.id});
   addEvent('late',t.assignee,'«'+t.title+'» اتأخرت عن موعدها',t.dept);
  }
 });
}
function simTick(){
 S.updatedAt=Date.now();
 var m=activeMeeting();
 if(m&&Date.now()>m.startAt+m.durationMin*MIN)endMeeting(m);
 checkOverdue();
 var fns=[evHandoff,evHandoff,evStart,evStart,evBlock,evApprove,evMeeting,evBreak,evNote];
 var order=fns.slice().sort(function(){return Math.random()-0.5});
 for(var i=0;i<order.length;i++){if(order[i]())break}
 renderAll();
}

/* ================= drag & drop ================= */
function zoneAt(x,y){
 var zs=$$('.zone[data-zone],.col[data-zone]');
 for(var i=0;i<zs.length;i++){
  var r=zs[i].getBoundingClientRect();
  if(r.width>4&&r.height>4&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)return zs[i];
 }
 return null;
}
var drag={armed:false,active:false,id:null,el:null,ghost:null,x0:0,y0:0,target:null};
function dzClear(){$$('.zone.drop,.col.drop').forEach(function(z){z.classList.remove('drop')})}
document.addEventListener('pointerdown',function(ev){
 if(ev.button&&ev.button!==0)return;
 var el=ev.target.closest('.chip[data-task],.tcard[data-task]');
 if(!el)return;
 drag.armed=true;drag.active=false;drag.id=el.dataset.task;drag.el=el;drag.x0=ev.clientX;drag.y0=ev.clientY;
});
document.addEventListener('pointermove',function(ev){
 if(!drag.armed)return;
 if(!drag.active){
  var dx=ev.clientX-drag.x0,dy=ev.clientY-drag.y0;
  if(Math.sqrt(dx*dx+dy*dy)<9)return;
  drag.active=true;
  var t=task(drag.id);
  drag.ghost=document.createElement('div');drag.ghost.className='ghostdrag';drag.ghost.textContent=t?t.title:'مهمة';
  document.body.appendChild(drag.ghost);
  if(drag.el)drag.el.style.opacity='.45';
 }
 if(drag.ghost){drag.ghost.style.left=ev.clientX+'px';drag.ghost.style.top=ev.clientY+'px'}
 var zone=zoneAt(ev.clientX,ev.clientY);
 if(zone!==drag.target){dzClear();drag.target=zone;if(zone)zone.classList.add('drop')}
 ev.preventDefault();
},{passive:false});
document.addEventListener('pointerup',function(ev){
 if(!drag.armed)return;
 var wasActive=drag.active,id=drag.id,zone=drag.target;
 drag.armed=false;drag.active=false;drag.target=null;
 if(drag.ghost){drag.ghost.remove();drag.ghost=null}
 if(drag.el)drag.el.style.opacity='';
 dzClear();
 if(wasActive&&zone&&zone.dataset.zone){moveTaskToDept(id,zone.dataset.zone,{manual:true})}
});
document.addEventListener('pointercancel',function(){
 drag.armed=false;drag.active=false;
 if(drag.ghost){drag.ghost.remove();drag.ghost=null}
 if(drag.el)drag.el.style.opacity='';
 dzClear();
});

/* ================= search ================= */
function doSearch(q){
 var box=$('#qres');
 if(!q||q.trim().length<1){box.classList.add('hide');box.innerHTML='';return}
 q=q.trim();
 var res=[];
 S.agents.forEach(function(a){if((a.name+' '+a.role).indexOf(q)>-1)res.push({t:'agent',id:a.id,label:a.name+' — '+a.role,sub:dept(a.dept).name})});
 S.tasks.forEach(function(t){if(t.title.indexOf(q)>-1)res.push({t:'task',id:t.id,label:t.title,sub:dept(t.dept).name+' · '+TSTAT[t.status].label})});
 S.projects.forEach(function(p){if(p.name.indexOf(q)>-1)res.push({t:'project',id:p.id,label:p.name,sub:'مشروع · '+p.progress+'%'})});
 box.innerHTML=res.length?res.slice(0,12).map(function(r){
  return '<div class="row" data-sr="'+r.t+'|'+r.id+'"><span>'+({agent:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',task:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',project:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/></svg>'})[r.t]+'</span><div><b style="font-size:12.5px">'+esc(r.label)+'</b><br><small>'+esc(r.sub)+'</small></div></div>';
 }).join(''):'<div class="row"><small>مفيش نتايج</small></div>';
 box.classList.remove('hide');
}

/* ================= nav ================= */
function setView(name){
 $$('section[id^="v-"]').forEach(function(s){s.classList.toggle('hide',s.id!=='v-'+name)});
 $$('#nav-main a,#mnav a').forEach(function(a){a.classList.toggle('on',a.dataset.view===name)});
 if(window.innerWidth<=820)$('#sidebar').classList.remove('on');
 if(name==='settings')renderSettings();
 if(name==='agents')renderAgentsList();
 if(name==='reports')renderReports();
 if(name==='audit')renderAuditFull();
 if(name==='meetings')renderMeetings();
 if(name==='projects')renderProjects();
 if(name==='depts')renderDeptGrid();
 if(name==='legacy')setTimeout(syncLegacy,60);
 setTimeout(function(){HOSTS.forEach(function(h){var host=$(h);if(host)updateFloor(host)})},40);
 window.scrollTo({top:0,behavior:'smooth'});
}

/* ================= global wiring ================= */
document.addEventListener('click',function(ev){
 var t=ev.target;
 var x=t.closest('[data-close]');if(x){closePanel();return}
 var chip=t.closest('.chip[data-task],.tcard[data-task]');
 if(chip){ev.stopPropagation();openTask(chip.dataset.task);return}
 var v=t.closest('[data-view]');if(v){ev.preventDefault();setView(v.dataset.view);return}
 var ot=t.closest('[data-open-task]');if(ot){openTask(ot.dataset.openTask);return}
 var to=t.closest('[data-task-open]');if(to){openTask(to.dataset.taskOpen);return}
 var ag=t.closest('[data-agent]');if(ag){openAgent(ag.dataset.agent);return}
 var pj=t.closest('[data-project]');if(pj){openProject(pj.dataset.project);return}
 var dp=t.closest('[data-dept-open]');if(dp){openDept(dp.dataset.deptOpen);return}
 var rb=t.closest('[data-room-back]');if(rb){planZoom(rb.closest('.floor'),null);return}
 var rd=t.closest('[data-room-dept]');if(rd){openDept(rd.dataset.roomDept);return}
 var zn=t.closest('.zone[data-zone]');if(zn){var fl=zn.closest('.floor');
  if(fl&&fl.classList.contains('imgmode')){var zid=fl.dataset.zoom===zn.dataset.zone?null:zn.dataset.zone;planZoom(fl,zid)}
  else{openDept(zn.dataset.zone)}return}
 var ss=t.closest('[data-set-status]');if(ss){var p=ss.dataset.setStatus.split('|');setAgentStatus(p[0],p[1]);return}
 var sm=t.closest('[data-send-msg]');if(sm){
  var inp=$('#msgIn');var txt=inp&&inp.value.trim();
  if(txt){var a=agent(sm.dataset.sendMsg);
   addEvent('note',a.id,'أحمد بعت رسالة لـ'+a.name+' (محاكاة): «'+txt+'»',a.dept);
   a.lastActive=Date.now();inp.value='';touch();renderAll();
   toast('الرسالة اتسجلت في المحاكاة بس — مش اتبعتت لأي حد','warn');}
  return}
 var ar=t.closest('[data-ask-review]');if(ar){
  var ag2=agent(ar.dataset.askReview);
  if(ag2&&ag2.task){moveTaskToDept(ag2.task,'review',{manual:true})}else toast('مفيش مهمة حالية عشان تتبعت للمراجعة','warn');
  return}
 var stp=t.closest('[data-stop-task]');if(stp){
  var ag3=agent(stp.dataset.stopTask);
  if(ag3&&ag3.task){(function(tk,ag){
   confirmDlg('إيقاف المهمة','هيتم إيقاف «'+tk.title+'» وحالة '+ag.name+' هتتغيّر لمتوقف.',function(){
    tk.status='waiting';tk.updatedAt=Date.now();
    tk.history.push({ts:Date.now(),dept:tk.dept,agent:ag.id,note:'المدير وقف المهمة'});
    ag.status='stopped';ag.lastActive=Date.now();
    addEvent('status',ag.id,'المدير وقف مهمة «'+tk.title+'»',tk.dept);
    touch();renderAll();openAgent(ag.id);toast('المهمة اتوقفت','warn');
   },'إيقاف المهمة');
  })(task(ag3.task),ag3);}
  return}
 var rsm=t.closest('[data-resume-task]');if(rsm){
  var ag4=agent(rsm.dataset.resumeTask);
  if(ag4&&ag4.task){var tk2=task(ag4.task);tk2.status='active';tk2.updatedAt=Date.now();ag4.status='working';ag4.lastActive=Date.now();
   tk2.history.push({ts:Date.now(),dept:tk2.dept,agent:ag4.id,note:'إعادة تشغيل المهمة'});
   addEvent('work',ag4.id,'اترجعت مهمة «'+tk2.title+'» للشغل',tk2.dept);touch();renderAll();openAgent(ag4.id);toast('المهمة رجعت للشغل','ok')}
  return}
 var qs=t.closest('[data-quick-status]');if(qs){
  var pp=qs.dataset.quickStatus.split('|');var tt=task(pp[0]);
  if(tt){if(pp[1]==='done'){approveTask(tt.id)}else{tt.status=pp[1];tt.updatedAt=Date.now();
   tt.history.push({ts:Date.now(),dept:tt.dept,agent:tt.assignee,note:'تغيير حالة إلى '+TSTAT[pp[1]].label});
   addEvent('status',tt.assignee,'حالة «'+tt.title+'» بقت '+TSTAT[pp[1]].label,tt.dept);touch();renderAll();openTask(tt.id)}
   toast('تم تحديث حالة المهمة','ok')}
  return}
 var ac=t.closest('[data-add-comment]');if(ac){
  var ci=$('#cmtIn');if(ci&&ci.value.trim()){var t3=task(ac.dataset.addComment);
   t3.comments.push({who:'أحمد',ts:Date.now(),text:ci.value.trim()});t3.updatedAt=Date.now();
   addEvent('note','a4','أحمد علّق على «'+t3.title+'»',t3.dept);touch();renderAll();openTask(t3.id);toast('التعليق اتضاف','ok')}
  return}
 var ap=t.closest('[data-approve]');if(ap){approveTask(ap.dataset.approve);toast('تم اعتماد المهمة','ok');return}
 var rt=t.closest('[data-return]');if(rt){returnTask(rt.dataset.return);return}
 var em=t.closest('[data-endmeet]');if(em){var mm=S.meetings.filter(function(z){return z.id===em.dataset.endmeet})[0];if(mm)endMeeting(mm);toast('الاجتماع انتهى واتولّدت مهامه','ok');return}
 var alf=t.closest('[data-dept-filter]');if(alf){var fp=alf.dataset.deptFilter.split('|');deptFilter=fp[0];openDept(fp[1]);return}
 var alr=t.closest('[data-alert-read]');if(alr){var a1=S.alerts.filter(function(z){return z.id===alr.dataset.alertRead})[0];if(a1){a1.read=true;touch();renderBell();save();openAlerts()}return}
 var ali=t.closest('[data-alert-ignore]');if(ali){var a2=S.alerts.filter(function(z){return z.id===ali.dataset.alertIgnore})[0];if(a2){a2.ignored=true;a2.read=true;touch();renderBell();save();openAlerts()}return}
 var alt=t.closest('[data-alert-task]');if(alt){
  var a3=S.alerts.filter(function(z){return z.id===alt.dataset.alertTask})[0];
  if(a3){var nt={id:uid('t'),title:'متابعة: '+a3.title,project:'p1',dept:'marketing',assignee:'a3',status:'active',progress:0,priority:a3.sev==='high'?'high':'med',start:Date.now(),due:Date.now()+DAY,note:a3.body,comments:[],files:[],history:[{ts:Date.now(),dept:'marketing',agent:'a3',note:'مهمة اتولدت من تنبيه'}]};
   S.tasks.unshift(nt);a3.read=true;a3.ignored=true;
   addEvent('create','a4','تنبيه اتحوّل لمهمة: «'+nt.title+'»','marketing');
   touch();renderAll();openAlerts();toast('التنبيه اتحوّل لمهمة','ok')}
  return}
 var fs=t.closest('[data-filter-status]');if(fs){S.filters.status=fs.dataset.filterStatus;touch();renderAgentsList();openFilters();return}
 var fd=t.closest('[data-filter-dept]');if(fd){S.filters.dept=fd.dataset.filterDept;touch();renderAgentsList();openFilters();return}
 var sp=t.closest('[data-speed]');if(sp){SIM.speed=parseFloat(sp.dataset.speed);S.sim.speed=SIM.speed;save();renderSettings();if(SIM.running){simStop();simStart()}toast('سرعة المحاكاة: ×'+SIM.speed,'ok');return}
 var sr=t.closest('[data-sr]');if(sr){
  var q=sr.dataset.sr.split('|');
  $('#qres').classList.add('hide');$('#q').value='';
  if(q[0]==='agent')openAgent(q[1]);else if(q[0]==='task')openTask(q[1]);else openProject(q[1]);
  return}
 var mg=t.closest('[data-mgr-approve]');if(mg){var aw=S.tasks.filter(function(z){return z.status==='waiting'})[0];if(aw){approveTask(aw.id);toast('اتعمدت: '+aw.title,'ok');openManager()}else toast('مفيش مهام مستنية اعتماد','warn');return}
 var mgr=t.closest('[data-mgr-return]');if(mgr){var l1=S.tasks.filter(function(z){return z.status==='reviewing'})[0];if(l1){returnTask(l1.id)}else toast('مفيش مهام للمراجعة','warn');return}
 var mga=t.closest('[data-mgr-assign]');if(mga){
  var free=S.agents.filter(function(a){return a.status==='available'})[0];
  var opn=S.tasks.filter(function(z){return z.status!=='done'&&!z.assignee})[0];
  if(free&&opn){opn.assignee=free.id;free.task=opn.id;free.status='working';touch();renderAll();toast('اتعيّن '+free.name+' على «'+opn.title+'»','ok')}
  else toast('مفيش مهمة بدون مسؤول أو مفيش Agent متاح','warn');return}
 var mgp=t.closest('[data-mgr-priority]');if(mgp){
  var tp=S.tasks.filter(function(z){return z.status!=='done'})[0];
  if(tp){tp.priority=tp.priority==='high'?'med':tp.priority==='med'?'low':'high';tp.updatedAt=Date.now();
   addEvent('status','a4','أولوية «'+tp.title+'» بقت '+(tp.priority==='high'?'عالية':tp.priority==='med'?'متوسطة':'منخفضة'),tp.dept);
   touch();renderAll();toast('الأولوية اتغيّرت','ok')}
  return}
 var mgn=t.closest('[data-mgr-note]');if(mgn){
  var tn=S.tasks.filter(function(z){return z.status!=='done'})[0];
  if(tn){tn.comments.push({who:'أحمد',ts:Date.now(),text:'ملاحظة من المدير: راجع الأولوية والتسليم.'});tn.updatedAt=Date.now();
   addEvent('note','a4','أحمد بعت ملاحظة على «'+tn.title+'»',tn.dept);touch();renderAll();toast('الملاحظة اتسجلت','ok')}
  return}
 var mgm=t.closest('[data-mgr-meet]');if(mgm){document.getElementById('mgrOverlay')&&document.getElementById('mgrOverlay').remove();setView('meetings');return}
});
document.addEventListener('change',function(ev){
 var t=ev.target;
 if(t.matches('[data-move-agent]')){
  var a=agent(t.dataset.moveAgent);var d=t.value;
  if(a){moveAgentTo(a,d);a.lastActive=Date.now();
   addEvent('move',a.id,'المدير نقل '+a.name+' إلى '+dept(d).name,d);
   touch();renderAll();openAgent(a.id);toast(a.name+' اتنقل '+dept(d).name,'ok')}
  return}
 if(t.matches('[data-move-task]')){
  moveTaskToDept(t.dataset.moveTask,t.value,{manual:true});
  openTask(t.dataset.moveTask);
  return}
});

/* ================= init ================= */
function init(){
 load();
 SIM.speed=(S.sim&&S.sim.speed)||1;
 HOSTS.forEach(function(h){var host=$(h);if(host)buildFloor(host)});
 renderAll();
 setView('office');
 $('#scrim').addEventListener('click',closePanel);
 $('#btnBell').addEventListener('click',openAlerts);
 $('#btnFilters').addEventListener('click',openFilters);
 $('#btnNewTask').addEventListener('click',openNewTask);
 $('#btnManager').addEventListener('click',openManager);
 $('#btnSim').addEventListener('click',function(){if(SIM.running){simStop();toast('المحاكاة وقفت','warn')}else{simStart();toast('المحاكاة اشتغلت','ok')}});
 $('#feedClose').addEventListener('click',function(){$('#feedcol').classList.remove('on')});
 $('#btnFeed').addEventListener('click',function(){$('#feedcol').classList.toggle('on')});
 $('#sideOpen').addEventListener('click',function(){$('#sidebar').classList.toggle('on')});
 $('#mnavMore').addEventListener('click',function(){$('#sidebar').classList.add('on')});
 $('#q').addEventListener('input',function(e){doSearch(e.target.value)});
 document.addEventListener('click',function(e){if(!e.target.closest('.search'))$('#qres').classList.add('hide')});
 window.addEventListener('resize',function(){HOSTS.forEach(function(h){var host=$(h);if(host)updateFloor(host)});fitPlan()});
 setInterval(function(){
  var mc=$('#mcount');var m=activeMeeting();
  if(mc&&m){mc.textContent=Math.max(0,Math.floor((m.startAt+m.durationMin*MIN-Date.now())/MIN))+' دقيقة'}
 },10000);
 SIM.running=false;S.sim.running=false;clearTimeout(SIM.timer);renderHeaderInfo();save();
 setTimeout(function(){toast('دي معاينة محاكاة: كل الحركة والبيانات تجريبية ومحفوظة عندك بس','warn')},1200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();


