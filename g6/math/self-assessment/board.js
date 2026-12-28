/* القلم والسبورة لبطاقات «قيّمي نفسك» — نسخة من سبورة غرف الهروب كما هي؛ التغيير الوحيد مفاتيح الحفظ في الجهاز. */
/* القلم والسبورة لغرف هروب ثاني متوسط (نسخة من third/board.js لغرف ثالث متوسط).
   منسوخة كما هي من درس «تطبيقات على النظام المكون من معادلتين» (school-math-work/ثالث-متوسط/elimination-apps-lab/student.html):
   القلم على الصفحة، والسبورة بصفحات وخلفية مربعات أو سطور أو بيضاء. التغيير الوحيد: مفاتيح الحفظ في الجهاز تبدأ بـ sa-g6- حتى لا تختلط بسبورة الدرس. */
(function(){
if(document.getElementById('wbCv'))return;
const $=id=>document.getElementById(id);
const AR=n=>String(n).replace(/-/g,'−').replace(/\./g,'٫').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const st=document.createElement('style');st.textContent="#penBar[hidden],#wb[hidden],#inkBox[hidden]{display:none!important}\n#penBar,#wb,.erDock{--paper:#FFFFFF;--soft:#EEF4FB;--ink:#1E2B45;--muted:#5A6780;--line:#3A86C4}\n#penBar button,#wb button,.erDock button{font:700 16px 'Tajawal',Tahoma,sans-serif;min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid #DCE7F3;background:var(--paper);color:var(--ink);cursor:pointer}\n.dock{position:fixed;bottom:12px;inset-inline-start:12px;inset-inline-end:12px;display:flex;flex-wrap:wrap;gap:6px;z-index:20;pointer-events:none}.dock button{pointer-events:auto}\n.erDock{bottom:calc(30px + env(safe-area-inset-bottom,0px));z-index:10000}\n#inkBox{position:absolute;top:0;left:0;z-index:15;pointer-events:none;overflow:hidden}\n#ink{display:block}\n#penBar{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:25;background:var(--paper);border:2px solid #DCE7F3;border-radius:16px;padding:5px;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;max-width:96vw;width:max-content;box-shadow:0 10px 24px -12px rgba(20,30,60,.45)}\n#penBar button{min-height:40px;min-width:40px;padding:4px 7px;font-size:14px}\n#penBar .sw{width:26px;height:26px;border-radius:50%;display:inline-block;vertical-align:middle;border:2px solid #fff;box-shadow:0 0 0 1px #c9d6e6}\n#penBar [aria-pressed=true]{outline:3px solid var(--line);outline-offset:1px}\n#penGrip{cursor:move;touch-action:none;user-select:none;text-align:center;font:700 13px 'Tajawal',sans-serif;color:var(--muted);background:var(--soft);border-radius:10px;padding:9px 8px;min-height:40px}\n#penBar.moved{inset:auto;transform:none}\n#penBar .grp{display:flex;gap:4px}\n@media(max-width:600px){#penBar{top:auto;bottom:64px}}\n#wb{position:fixed;top:8px;bottom:72px;left:8px;width:min(560px,46vw);z-index:24;background:#fff;border:2px solid #CFDDEE;border-radius:16px;box-shadow:0 16px 34px -14px rgba(20,30,60,.45);display:flex;flex-direction:column;overflow:hidden}\n#wb[hidden]{display:none!important}\n#wb.right{left:auto;right:8px}#wb.big{left:8px;right:8px;width:auto}\n.wbBar{display:flex;flex-wrap:wrap;gap:4px;padding:6px;background:var(--soft);border-bottom:2px solid #DCE7F3;align-items:center}\n.wbBar button{min-height:38px;min-width:38px;padding:2px 9px;font-size:14px}\n.wbBar .sw{width:32px;height:32px;min-width:32px;min-height:32px;border-radius:50%;padding:0;border:3px solid #fff;box-shadow:0 0 0 2px #CFDDEE}\n.wbBar .sw[aria-pressed=true]{box-shadow:0 0 0 3px var(--ink)}\n.wbBar .sep{width:1px;align-self:stretch;background:#DCE7F3;margin:0 2px}.wbBar .pgN{font-weight:800;min-width:44px;text-align:center}\n#wbCv{flex:1;width:100%;min-height:0;touch-action:none;display:block;cursor:crosshair}\nbody.wbL{padding-left:calc(min(560px,46vw) + 14px)}body.wbR{padding-right:calc(min(560px,46vw) + 14px)}\n@media(max-width:700px){#wb{width:auto;right:8px}body.wbL,body.wbR{padding:0}}\n\n#wb.free{right:auto;bottom:auto}\n#wb.big{left:8px!important;right:8px!important;top:8px!important;bottom:72px!important;width:auto!important;height:auto!important}\n.wbGrip{cursor:move;touch-action:none;background:#fff!important;font-weight:800}\n.wbRs{position:absolute;right:2px;bottom:0;width:30px;height:30px;display:grid;place-items:center;color:#8A9BB3;font-size:18px;cursor:nwse-resize;touch-action:none;user-select:none;-webkit-user-select:none}\n#wb{position:fixed}\n#wb .wbBar button{touch-action:manipulation}";document.head.appendChild(st);
const holder=document.createElement('div');holder.innerHTML="<div id=\"wb\" hidden aria-label=\"السبورة\">\n<div class=\"wbBar\">\n<button type=\"button\" class=\"wbGrip\" data-nopen aria-label=\"اسحبي لتحريك السبورة\">⠿ تحريك</button>\n<button type=\"button\" data-t=\"pen\" aria-pressed=\"true\">✏️ قلم</button><button type=\"button\" data-t=\"hl\" aria-pressed=\"false\">🖍️ تظليل</button><button type=\"button\" data-t=\"er\" aria-pressed=\"false\">ممحاة</button>\n<span class=\"sep\"></span>\n<button type=\"button\" class=\"sw\" data-c=\"#1E2B45\" aria-label=\"أسود\" aria-pressed=\"true\" style=\"background:#1E2B45\"></button><button type=\"button\" class=\"sw\" data-c=\"#2F6FB3\" aria-label=\"أزرق\" aria-pressed=\"false\" style=\"background:#2F6FB3\"></button><button type=\"button\" class=\"sw\" data-c=\"#E2574C\" aria-label=\"أحمر\" aria-pressed=\"false\" style=\"background:#E2574C\"></button><button type=\"button\" class=\"sw\" data-c=\"#1F9D6B\" aria-label=\"أخضر\" aria-pressed=\"false\" style=\"background:#1F9D6B\"></button>\n<button type=\"button\" data-w=\"3\" aria-pressed=\"true\" aria-label=\"خط رفيع\">رفيع</button><button type=\"button\" data-w=\"6\" aria-pressed=\"false\" aria-label=\"خط عريض\">عريض</button>\n<span class=\"sep\"></span>\n<button type=\"button\" data-a=\"undo\">تراجع</button><button type=\"button\" data-a=\"clear\">مسح الصفحة</button>\n<span class=\"sep\"></span>\n<button type=\"button\" data-bg=\"grid\" aria-pressed=\"true\">مربعات</button><button type=\"button\" data-bg=\"lines\" aria-pressed=\"false\">سطور</button><button type=\"button\" data-bg=\"plain\" aria-pressed=\"false\">بيضاء</button>\n<span class=\"sep\"></span>\n<button type=\"button\" data-a=\"prev\" aria-label=\"الصفحة السابقة\">→</button><span id=\"wbPg\" class=\"pgN\">١ / ١</span><button type=\"button\" data-a=\"next\" aria-label=\"الصفحة التالية\">←</button><button type=\"button\" data-a=\"new\">+ صفحة</button>\n<span class=\"sep\"></span>\n<button type=\"button\" data-a=\"side\" aria-label=\"نقل السبورة للجهة الأخرى\">⇄</button><button type=\"button\" data-a=\"big\">تكبير</button><button type=\"button\" data-a=\"close\" aria-label=\"إغلاق السبورة\">✕</button>\n</div>\n<canvas id=\"wbCv\"></canvas>\n<div class=\"wbRs\" aria-label=\"اسحبي لتغيير حجم السبورة\">◢</div>\n</div>\n<div id=\"inkBox\" aria-hidden=\"true\"><canvas id=\"ink\"></canvas></div>\n<div id=\"penBar\" hidden role=\"toolbar\" aria-label=\"أدوات القلم\">\n<div id=\"penGrip\" title=\"اسحبي لتحريك الأدوات\">⠿</div>\n<button type=\"button\" id=\"penMode\" aria-pressed=\"false\" title=\"قلم الآيباد والماوس يكتبان دائمًا. «الإصبع يكتب»: إصبع واحد يكتب وإصبعان يحرّكان الصفحة\">✋ الإصبع يتحكّم</button>\n<div class=\"grp\"><button type=\"button\" data-pc=\"#E2574C\" aria-pressed=\"true\" aria-label=\"أحمر\"><span class=\"sw\" style=\"background:#E2574C\"></span></button><button type=\"button\" data-pc=\"#1F6FB8\" aria-pressed=\"false\" aria-label=\"أزرق\"><span class=\"sw\" style=\"background:#1F6FB8\"></span></button>\n<button type=\"button\" data-pc=\"#1E8A5A\" aria-pressed=\"false\" aria-label=\"أخضر\"><span class=\"sw\" style=\"background:#1E8A5A\"></span></button><button type=\"button\" data-pc=\"#1E2B45\" aria-pressed=\"false\" aria-label=\"أسود\"><span class=\"sw\" style=\"background:#1E2B45\"></span></button></div>\n<div class=\"grp\"><button type=\"button\" data-pw=\"3\" aria-pressed=\"true\">رفيع</button><button type=\"button\" data-pw=\"7\" aria-pressed=\"false\">عريض</button></div>\n<div class=\"grp\"><button type=\"button\" data-pt=\"pen\" aria-pressed=\"true\">✏️ قلم</button><button type=\"button\" data-pt=\"er\" aria-pressed=\"false\">ممحاة</button></div>\n<div class=\"grp\"><button type=\"button\" id=\"penUndo\">تراجع</button><button type=\"button\" data-pt=\"hl\" aria-pressed=\"false\">تظليل</button></div>\n<div class=\"grp\"><button type=\"button\" data-sc=\"-1\" aria-label=\"للأعلى\">▲</button><button type=\"button\" data-sc=\"1\" aria-label=\"للأسفل\">▼</button></div>\n<div class=\"grp\"><button type=\"button\" id=\"penClear\">مسح الكل</button><button type=\"button\" id=\"penClose\" aria-label=\"إغلاق القلم\">✕</button></div>\n</div>\n<div class=\"dock erDock\"><button type=\"button\" id=\"openPen\">القلم</button><button type=\"button\" id=\"openWB\" aria-pressed=\"false\">السبورة</button></div>";while(holder.firstChild)document.body.appendChild(holder.firstChild);
/* ===== القلم =====
   - طبقة ملصقة على الصفحة (تتحرك معها بلا اهتزاز).
   - قلم الآيباد والماوس يكتبان، والإصبع يحرّك الصفحة.
   - الأزرار وخانات الإجابة والمؤشرات تعمل كالمعتاد والقلم شغّال (لا يُكتب فوقها).
   - في وضع «الإصبع يكتب»: إصبع واحد يكتب، وإصبعان يحرّكان الصفحة.
   - الرسم يعيد رسم الجزء المتغيّر فقط، فلا يثقل على الآيباد. */
{const box=$('inkBox'),cv=$('ink'),bar=$('penBar'),ctx=cv.getContext('2d');const store={};
 let on=false,color='#E2574C',wid=3,tool='pen',cur=null,key='',W=0,H=0,CH=0,dpr=1,fingerDraws=false,aid=null,pan=null,lastDraw=0;
 const keyNow=()=>location.hash==='#p2'?'p2':'p1',strokes=()=>store[key]||(store[key]=[]);
 const MAXPX=16e6;
 function size(){const w=document.documentElement.clientWidth,ch=Math.max(document.body.offsetHeight,innerHeight);
  if(w!==W||ch>H){W=w;H=Math.ceil((ch+600)/1200)*1200;dpr=Math.min(devicePixelRatio||1,Math.sqrt(MAXPX/(W*H)));cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';full()}
  if(ch!==CH){CH=ch;box.style.width=W+'px';box.style.height=CH+'px'}}
 const bb=(p,w)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const q of p){if(q[0]<a)a=q[0];if(q[1]<b)b=q[1];if(q[0]>c)c=q[0];if(q[1]>d)d=q[1]}const m=w/2+3;return[a-m,b-m,c+m,d+m]};
 const hit=(r,s)=>s.b&&!(s.b[2]<r[0]||s.b[0]>r[2]||s.b[3]<r[1]||s.b[1]>r[3]);
 function line(st){const p=st.p;if(!p||!p.length)return;ctx.save();ctx.strokeStyle=st.c;ctx.lineWidth=st.w;ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=st.a;ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);
  if(p.length===1)ctx.lineTo(p[0][0]+.1,p[0][1]);for(let k=1;k<p.length-1;k++){const mx=(p[k][0]+p[k+1][0])/2,my=(p[k][1]+p[k+1][1])/2;ctx.quadraticCurveTo(p[k][0],p[k][1],mx,my)}if(p.length>1)ctx.lineTo(p[p.length-1][0],p[p.length-1][1]);ctx.stroke();ctx.restore()}
 function full(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);strokes().forEach(line);if(cur&&cur.p)line(cur)}
 function part(r){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.save();ctx.beginPath();ctx.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);ctx.clip();ctx.clearRect(r[0],r[1],r[2]-r[0],r[3]-r[1]);
  strokes().forEach(s=>{if(hit(r,s))line(s)});if(cur&&cur.p)line(cur);ctx.restore()}
 function check(){const k=keyNow();if(k!==key){key=k;cur=null;aid=null;full()}}
 setInterval(()=>{check();size()},400);addEventListener('resize',size);
 const pos=e=>[e.pageX,e.pageY];
 function erase(x,y){const a=strokes();for(let j=a.length-1;j>=0;j--)if(a[j].p.some(q=>Math.hypot(q[0]-x,q[1]-y)<18+a[j].w/2)){const s=a.splice(j,1)[0];part(s.b)}}
 function start(e){check();const[x,y]=pos(e);if(tool==='er'){cur={er:1};erase(x,y);return}const w=tool==='hl'?22:wid;cur={c:color,w,a:tool==='hl'?.35:1,p:[[x,y]]};part(bb(cur.p,w))}
 function move(e){if(!cur)return;let evs=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!evs.length)evs=[e];
  if(cur.er){evs.forEach(ev=>{const[x,y]=pos(ev);erase(x,y)});return}
  const n0=cur.p.length;evs.forEach(ev=>cur.p.push(pos(ev)));part(bb(cur.p.slice(Math.max(0,n0-3)),cur.w))}
 function end(){if(cur&&!cur.er&&cur.p.length){cur.b=bb(cur.p,cur.w);strokes().push(cur);lastDraw=Date.now()}cur=null;aid=null}
 function cancel(){if(cur&&!cur.er&&cur.p){const r=bb(cur.p,cur.w);cur=null;part(r)}cur=null;aid=null}
 /* ما لا يُكتب فوقه: الأزرار والخانات والمؤشرات والنوافذ */
 const free=t=>!!(t&&t.closest&&t.closest('button,a,input,select,textarea,label,summary,.flip,dialog,.pad,.dock,#penBar,#calc,#kp,#wb'));
 const writes=e=>e.pointerType==='pen'||e.pointerType==='mouse'||(e.pointerType==='touch'&&fingerDraws);
 document.addEventListener('pointerdown',e=>{if(!on||free(e.target)||!writes(e)||pan)return;if(e.pointerType==='mouse'&&e.button!==0)return;
  if(aid!==null){if(e.pointerType==='touch')return;cancel()}e.preventDefault();aid=e.pointerId;start(e)},true);
 document.addEventListener('pointermove',e=>{if(aid===null||e.pointerId!==aid)return;e.preventDefault();move(e)},true);
 ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,e=>{if(aid===null||e.pointerId!==aid)return;end()},true));
 document.addEventListener('click',e=>{if(on&&Date.now()-lastDraw<350&&!free(e.target)){e.preventDefault();e.stopPropagation()}},true);
 /* اللمس: منع تحريك الصفحة أثناء الكتابة فقط، وإصبعان يحرّكان الصفحة */
 const stylus=e=>[...(e.changedTouches||[])].some(t=>t.touchType==='stylus');
 const mid=T=>[(T[0].clientX+T[1].clientX)/2,(T[0].clientY+T[1].clientY)/2];
 document.addEventListener('touchstart',e=>{if(!on||free(e.target))return;
  if(fingerDraws&&e.touches.length>=2&&!stylus(e)){cancel();pan=mid(e.touches);e.preventDefault();return}
  if(stylus(e)||fingerDraws)e.preventDefault()},{passive:false,capture:true});
 document.addEventListener('touchmove',e=>{if(!on)return;
  if(pan&&e.touches.length>=2){const m=mid(e.touches);scrollBy(pan[0]-m[0],pan[1]-m[1]);pan=m;e.preventDefault();return}
  if(aid!==null||stylus(e))e.preventDefault()},{passive:false,capture:true});
 ['touchend','touchcancel'].forEach(t=>document.addEventListener(t,e=>{if(e.touches.length<2)pan=null},{capture:true}));
 document.addEventListener('selectstart',e=>{if(on&&aid!==null)e.preventDefault()});
 function modeLabel(){const b=$('penMode');b.setAttribute('aria-pressed',fingerDraws);b.textContent=fingerDraws?'☝️ الإصبع يكتب':'✋ الإصبع يحرّك'}
 function setOn(v){on=v;cancel();pan=null;document.body.classList.toggle('inking',on);bar.hidden=!on;$('openPen').setAttribute('aria-pressed',on);$('openPen').textContent=on?'إيقاف القلم':'القلم';size()}
 $('openPen').addEventListener('click',()=>setOn(!on));$('penClose').addEventListener('click',()=>setOn(false));
 $('penMode').addEventListener('click',()=>{fingerDraws=!fingerDraws;modeLabel()});modeLabel();
 const pick=t=>{tool=t;bar.querySelectorAll('[data-pt]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pt===t))};
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.pt)pick(b.dataset.pt);
  if(b.dataset.pc){color=b.dataset.pc;bar.querySelectorAll('[data-pc]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(tool==='er')pick('pen')}
  if(b.dataset.pw){wid=+b.dataset.pw;bar.querySelectorAll('[data-pw]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(tool!=='pen')pick('pen')}});
 const undo=()=>{const s=strokes().pop();if(s)part(s.b)};
 $('penUndo').addEventListener('click',undo);
 $('penClear').addEventListener('click',()=>{store[key]=[];full()});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b){e.preventDefault();scrollBy({top:+b.dataset.sc*innerHeight*.6,behavior:'smooth'})}});
 addEventListener('keydown',e=>{if(!on||e.target.closest('input,textarea'))return;if(e.key==='Escape')setOn(false);if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();undo()}});
 window.__ink={strokes:()=>strokes().length,on:()=>on};
 check();size()}
{const bar=$('penBar'),g=$('penGrip');let sx,sy,ox,oy,dr=false;
 const place=(x,y)=>{const w=bar.offsetWidth,h=bar.offsetHeight;x=Math.min(Math.max(4,x),innerWidth-w-4);y=Math.min(Math.max(4,y),innerHeight-h-4);bar.classList.add('moved');bar.style.left=x+'px';bar.style.top=y+'px'};
 g.addEventListener('pointerdown',e=>{dr=true;g.setPointerCapture(e.pointerId);const r=bar.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;e.preventDefault()});
 g.addEventListener('pointermove',e=>{if(dr)place(ox+e.clientX-sx,oy+e.clientY-sy)});
 const end=()=>{if(!dr)return;dr=false;try{localStorage.setItem('sa-g6-pen-pos',JSON.stringify([bar.offsetLeft,bar.offsetTop]))}catch(e){}};
 g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
 $('openPen').addEventListener('click',()=>setTimeout(()=>{if(bar.hidden)return;let pos=null;try{pos=JSON.parse(localStorage.getItem('sa-g6-pen-pos')||'null')}catch(e){}if(pos)place(pos[0],pos[1])}));
 addEventListener('resize',()=>{if(bar.classList.contains('moved'))place(bar.offsetLeft,bar.offsetTop)})}
/* ===== السبورة الصغيرة (للمعلمة فقط) =====
   لوحة على جنب الصفحة تُفتح وتُغلق، وفيها صفحات. قلم الآيباد والماوس يكتبان،
   والإصبع يكتب أيضًا ما لم يُستعمل قلم الآيباد (فيُتجاهل لمس راحة اليد). تُحفظ في هذا الجهاز. */
{const W=$('wb'),cv=$('wbCv'),ctx=cv.getContext('2d'),KEY='sa-g6-wb-v1';
 let pages=[[]],pg=0,color='#1E2B45',wid=3,tool='pen',bg='grid',cur=null,aid=null,penSeen=false,cw=0,ch=0,dpr=1;
 try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&Array.isArray(d.pages)&&d.pages.length){pages=d.pages;pg=Math.min(d.pg||0,pages.length-1);bg=d.bg||'grid'}}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({pages,pg,bg}))}catch(e){}};
 const S=()=>pages[pg];
 function back(){ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,cw,ch);if(bg==='plain')return;ctx.strokeStyle=bg==='grid'?'#E3ECF6':'#DCE7F3';ctx.lineWidth=1;ctx.beginPath();
  const g=bg==='grid'?28:40;for(let y=g;y<ch;y+=g){ctx.moveTo(0,y+.5);ctx.lineTo(cw,y+.5)}if(bg==='grid')for(let x=g;x<cw;x+=g){ctx.moveTo(x+.5,0);ctx.lineTo(x+.5,ch)}ctx.stroke()}
 function line(s){const p=s.p;if(!p.length)return;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=s.c;ctx.lineWidth=s.w;ctx.globalAlpha=s.a||1;
  ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);if(p.length===1)ctx.lineTo(p[0][0]+.1,p[0][1]);
  for(let k=1;k<p.length-1;k++)ctx.quadraticCurveTo(p[k][0],p[k][1],(p[k][0]+p[k+1][0])/2,(p[k][1]+p[k+1][1])/2);if(p.length>1)ctx.lineTo(p[p.length-1][0],p[p.length-1][1]);ctx.stroke();ctx.restore()}
 function full(){ctx.setTransform(dpr,0,0,dpr,0,0);back();const a=S();a.filter(x=>x.a).forEach(line);a.filter(x=>!x.a).forEach(line);if(cur&&!cur.er)line(cur);$('wbPg').textContent=`${AR(pg+1)} / ${AR(pages.length)}`}
 function size(){const r=cv.getBoundingClientRect();if(!r.width)return;dpr=Math.min(devicePixelRatio||1,2);cw=r.width;ch=r.height;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);full()}
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType==='pen')penSeen=true;if(e.pointerType==='touch'&&penSeen)return;if(e.pointerType==='mouse'&&e.button!==0)return;if(aid!==null)return;
  e.preventDefault();aid=e.pointerId;try{cv.setPointerCapture(aid)}catch(_){}if(tool==='er'){cur={er:1};erase(pos(e));return}cur=tool==='hl'?{c:'#FFD60A',w:22,a:.45,p:[pos(e)]}:{c:color,w:wid,p:[pos(e)]};ctx.setTransform(dpr,0,0,dpr,0,0);line(cur)});
 function erase([x,y]){const a=S(),n=a.length;for(let j=a.length-1;j>=0;j--)if(a[j].p.some(q=>Math.hypot(q[0]-x,q[1]-y)<14+a[j].w/2))a.splice(j,1);if(a.length!==n){full();cur.gone=1}}
 cv.addEventListener('pointermove',e=>{if(e.pointerId!==aid||!cur)return;e.preventDefault();const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(cur.er){(ev.length?ev:[e]).forEach(x=>erase(pos(x)));return}const n0=cur.p.length;(ev.length?ev:[e]).forEach(x=>cur.p.push(pos(x)));
  if(cur.a){full();return}ctx.setTransform(dpr,0,0,dpr,0,0);line({...cur,p:cur.p.slice(Math.max(0,n0-2))})});
 const end=e=>{if(e.pointerId!==aid)return;aid=null;if(cur&&cur.er){if(cur.gone)save();cur=null;return}if(cur){S().push(cur);cur=null;full();save()}};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
 const bar=W.querySelector('.wbBar');
 const mark=(sel,b)=>bar.querySelectorAll(sel).forEach(x=>x.setAttribute('aria-pressed',x===b));
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.c){color=b.dataset.c;tool='pen';mark('[data-c]',b);mark('[data-t]',bar.querySelector('[data-t="pen"]'))}
  if(b.dataset.w){wid=+b.dataset.w;mark('[data-w]',b);tool='pen';mark('[data-t]',bar.querySelector('[data-t="pen"]'))}
  if(b.dataset.t){tool=b.dataset.t;mark('[data-t]',b)}
  if(b.dataset.bg){bg=b.dataset.bg;mark('[data-bg]',b);full();save()}
  const a=b.dataset.a;
  if(a==='undo'){S().pop();full();save()}
  if(a==='clear'){if(S().length){pages[pg]=[];full();save()}}
  if(a==='new'){pages.push([]);pg=pages.length-1;full();save()}
  if(a==='prev'&&pg>0){pg--;full();save()}
  if(a==='next'&&pg<pages.length-1){pg++;full();save()}
  if(a==='big'){W.classList.toggle('big');b.textContent=W.classList.contains('big')?'تصغير':'تكبير';side();requestAnimationFrame(size)}
  if(a==='side'){if(!b.dataset.wasFree)W.classList.toggle('right');delete b.dataset.wasFree;side();requestAnimationFrame(size)}
  if(a==='close')openWB(false)});
 function side(){const R=W.classList.contains('right'),o=!W.hidden&&!W.classList.contains('big')&&!W.classList.contains('free');document.body.classList.toggle('wbL',o&&!R);document.body.classList.toggle('wbR',o&&R)}
 function openWB(v){W.hidden=!v;$('openWB').setAttribute('aria-pressed',v);$('openWB').textContent=v?'إغلاق السبورة':'السبورة';side();if(v)requestAnimationFrame(size)}
 $('openWB').addEventListener('click',()=>openWB(W.hidden));
 addEventListener('resize',()=>{if(!W.hidden)size()});addEventListener('wb-resize',()=>{if(!W.hidden)size()});
 mark('[data-bg]',bar.querySelector(`[data-bg="${bg}"]`));
 addEventListener('keydown',e=>{if(W.hidden||e.target.closest('input,textarea'))return;if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();S().pop();full();save()}})}

/* ===== قلم الآيباد يضغط الأزرار =====
   أحيانًا لا يحوّل الآيباد لمسة القلم على زر إلى ضغطة، فنضغط الزر بأنفسنا عند رفع القلم. */
{let pd=null,sup=0;
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='pen'){pd=null;return}const b=e.target.closest&&e.target.closest('button');pd=b?{b,x:e.clientX,y:e.clientY}:null},true);
 document.addEventListener('pointerup',e=>{if(e.pointerType!=='pen'||!pd)return;const{b,x,y}=pd;pd=null;if(b.disabled||b.dataset.nopen!==undefined||Math.hypot(e.clientX-x,e.clientY-y)>14)return;
  const t=document.elementFromPoint(e.clientX,e.clientY);if(!t||t.closest('button')!==b)return;sup=Date.now();b.click()},true);
 document.addEventListener('click',e=>{if(sup&&e.isTrusted&&Date.now()-sup<600){e.preventDefault();e.stopImmediatePropagation();sup=0}},true)}

/* السبورة: تحريك بالمقبض وتغيير الحجم من الزاوية */
{const W=$('wb'),KP='sa-g6-wb-pos';
 const fix=()=>{W.classList.add('free');document.body.classList.remove('wbL','wbR')};
 const keep=()=>{try{localStorage.setItem(KP,JSON.stringify([W.style.left,W.style.top,W.style.width,W.style.height]))}catch(e){}};
 function drag(h,mv){h.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const r=W.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;
   if(!W.classList.contains('free')){W.style.left=r.left+'px';W.style.top=r.top+'px';W.style.width=r.width+'px';W.style.height=r.height+'px';fix()}
   W.classList.remove('big');try{h.setPointerCapture(e.pointerId)}catch(_){}
   const m=ev=>{mv(r,ev.clientX-sx,ev.clientY-sy);window.dispatchEvent(new Event('wb-resize'))},u=()=>{h.removeEventListener('pointermove',m);h.removeEventListener('pointerup',u);h.removeEventListener('pointercancel',u);keep()};
   h.addEventListener('pointermove',m);h.addEventListener('pointerup',u);h.addEventListener('pointercancel',u)})}
 drag(W.querySelector('.wbGrip'),(r,dx,dy)=>{const h=Math.min(r.height,innerHeight-16);W.style.height=h+'px';W.style.left=Math.min(Math.max(0,r.left+dx),innerWidth-120)+'px';W.style.top=Math.min(Math.max(0,r.top+dy),innerHeight-h-8)+'px'});
 drag(W.querySelector('.wbRs'),(r,dx,dy)=>{W.style.width=Math.min(Math.max(300,r.width+dx),innerWidth-r.left-8)+'px';W.style.height=Math.min(Math.max(240,r.height+dy),innerHeight-r.top-8)+'px'});
 try{const p=JSON.parse(localStorage.getItem(KP)||'null');if(p&&p[0]){[W.style.left,W.style.top,W.style.width,W.style.height]=p;W.classList.add('free')}}catch(e){}
 W.querySelector('[data-a="side"]').addEventListener('click',e=>{if(W.classList.contains('free')){e.currentTarget.dataset.wasFree=1;W.classList.remove('free');W.style.left=W.style.top=W.style.width=W.style.height='';try{localStorage.removeItem(KP)}catch(e){}}},true)}
})();
