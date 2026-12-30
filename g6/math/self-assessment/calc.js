var __cE=false;function __cg(c,k,eq,ev){c=String(c==null?'':c);if(k==='C'){__cE=false;return{c:c,k:k,j:eq}}if(__cE){__cE=false;if(k!=='B'){c='';eq=false}}if(k==='B')return{c:c,k:k,j:eq};var isOp=/^[+*\/]$/.test(k);if(isOp||k==='-'){if(eq&&c==='')return null;if(isOp){c=c.replace(/[+\-*\/]+$/,'');if(c===''||/[(]$/.test(c))return null}else if(/(^|[+\-*\/(r])-$/.test(c))return null;return{c:c,k:k,j:eq}}if(k==='.'){var sg=eq?'':((c.match(/[0-9.]*$/)||[''])[0]);if(sg.indexOf('.')>=0)return null;if(sg==='')k='0.'}if(!eq&&/^[0-9.]/.test(k)&&/\)$/.test(c))c+='*';if(k==='('&&!eq&&/[0-9.)]$/.test(c)&&(c.match(/\(/g)||[]).length<=(c.match(/\)/g)||[]).length)c+='*';if(k==='='){c=c.replace(/[+\-*\/(r]+$/,'').replace(/([0-9.)])(?=\()/g,'$1*').replace(/\)(?=[0-9.])/g,')*');if(c==='')c='0';try{var v=ev(c);if(!isFinite(v))__cE=true}catch(e){__cE=true}}return{c:c,k:k,j:eq}}(function(){try{if(document.getElementById('calc-fix-css'))return;var s=document.createElement('style');s.id='calc-fix-css';s.textContent='#calc button,#ckeys button,#keys button,button[data-k]{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}';(document.head||document.documentElement).appendChild(s)}catch(e){}})();
/* الحاسبة العائمة: منسوخة من حاسبة الحصص التفاعلية (math-grade8/angles-lab) */
(function(){
if(document.getElementById('calc'))return;
const KEY=(window.SA&&window.SA.key)||'sa';
const css="#calc{--paper:#FFFFFF;--soft:#EEF4FB;--ink:#1E2B45;--muted:#5A6780;--trans:#E2574C;position:fixed;margin:0;inset:auto;width:300px;max-width:92vw;z-index:10001;border:2px solid #DCE7F3;border-radius:22px;padding:0;box-shadow:0 30px 60px -20px rgba(20,30,60,.5);color:var(--ink);background:var(--paper);direction:rtl}\n"+
"#calc button{font:700 16px \"Segoe UI\",Tahoma,Arial,sans-serif;min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid #DCE7F3;background:var(--paper);color:var(--ink);cursor:pointer;touch-action:manipulation}\n"+
"#calc .dlg{padding:12px;display:flex;flex-direction:column;gap:8px}\n"+
"#calc header{display:flex;justify-content:space-between;align-items:center;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--soft);border-radius:12px;padding:4px 4px 4px 10px}\n"+
"#calc header h3{margin:0;font:700 18px \"Segoe UI\",Tahoma,Arial,sans-serif}\n"+
"#calc header h3::after{content:'  · اسحبيها لأي مكان';font:500 13px \"Segoe UI\",Tahoma,Arial,sans-serif;color:var(--muted)}\n"+
"#calc .x{min-width:44px;font-size:20px}\n"+
"#calc .screen{background:#F3F7FC;border-radius:14px;padding:10px 14px;text-align:left;direction:ltr;min-height:70px;display:flex;flex-direction:column;justify-content:flex-end}\n"+
"#calc .screen .cxl,#calc .screen .crs{unicode-bidi:bidi-override;direction:ltr}\n"+
"#calc .screen .cxl{font:600 17px \"Segoe UI\",Tahoma,Arial,sans-serif;color:var(--muted);min-height:24px;word-break:break-all;margin:0;display:block}\n"+
"#calc .screen .crs{font:700 28px \"Segoe UI\",Tahoma,Arial,sans-serif;word-break:break-all}\n"+
"#calc .keys{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;direction:ltr}\n"+
"#calc .keys button{font:700 20px \"Segoe UI\",Tahoma,Arial,sans-serif;min-height:46px;padding:4px}\n"+
"#calc .keys .op{background:#DCEBF8;border-color:#DCEBF8}#calc .keys .eqk{background:var(--trans);border-color:var(--trans);color:#fff}\n"+
"#calc .sqRt{display:inline-block;white-space:nowrap;padding-right:.62em;margin:0 .1em;vertical-align:bottom;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 24' preserveAspectRatio='none'%3E%3Cpath d='M1 1 L6 23 L10 14 L13.5 16' fill='none' stroke='%23333' stroke-width='1.8' stroke-linejoin='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E\") right bottom/.62em 100% no-repeat;direction:ltr;unicode-bidi:isolate}#calc .sqRad{display:inline-block;border-top:2px solid #333;padding:2px 2px 0;line-height:1.25;direction:ltr;unicode-bidi:bidi-override}#calc .sqk{grid-column:1/-1;direction:rtl}#calc .sqk .sqs{font-size:1.2em;margin-left:.4em}#calc .sqDec{font-family:Arial,Helvetica,sans-serif;font-weight:700;font-style:normal;padding:0 .04em}\n"+
"@media print{#calc{display:none!important}}";
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const d=document.createElement('dialog');d.id='calc';
d.innerHTML='<div class="dlg"><header><h3>الحاسبة</h3><button type="button" class="x" data-cclose aria-label="إغلاق">×</button></header>'+
'<div class="screen" aria-live="polite"><p class="cxl" id="cEx"></p><div class="crs" id="cRs">٠</div></div>'+
'<div class="keys" id="ckeys">'+
'<button type="button" class="op sqk" data-k="r" aria-label="الجذر التربيعي"><span class="sqs">√</span>الجذر التربيعي</button><button type="button" class="clr" data-k="C">C</button><button type="button" class="clr" data-k="B">⌫</button><button type="button" class="op" data-k="(">( )</button><button type="button" class="op" data-k="/">÷</button>'+
'<button type="button" data-k="7">٧</button><button type="button" data-k="8">٨</button><button type="button" data-k="9">٩</button><button type="button" class="op" data-k="*">×</button>'+
'<button type="button" data-k="4">٤</button><button type="button" data-k="5">٥</button><button type="button" data-k="6">٦</button><button type="button" class="op" data-k="-">−</button>'+
'<button type="button" data-k="1">١</button><button type="button" data-k="2">٢</button><button type="button" data-k="3">٣</button><button type="button" class="op" data-k="+">+</button>'+
'<button type="button" data-k="0">٠</button><button type="button" data-k="."><span class="sqDec">,</span></button><button type="button" data-k="180" style="font-size:17px">١٨٠</button><button type="button" class="eqk" data-k="=">=</button>'+
'</div></div>';
document.body.appendChild(d);
const $=id=>document.getElementById(id);
const AR=s=>String(s).replace(/[0-9]/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const EN=s=>String(s).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
/* زر الحاسبة في الشريط السفلي جنب القلم والسبورة */
const dock=document.querySelector('.erDock');
const ob=document.createElement('button');ob.type='button';ob.id='openCalc';ob.textContent='الحاسبة';ob.setAttribute('aria-pressed','false');
if(dock){const wbb=$('openWB');dock.insertBefore(ob,wbb||null)}else{ob.style.cssText='position:fixed;bottom:30px;left:12px;z-index:10000';document.body.appendChild(ob)}
/* الجذر */
function __dc(t){return String(t).replace(/[٫.]/g,'<span class="sqDec">,</span>')}
function __sqE(t,p){if(t[p]==='r')return __sqE(t,p+1);if(t[p]==='('){var dd=0;for(var j=p;j<t.length;j++){if(t[j]==='(')dd++;else if(t[j]===')'&&!--dd)return j+1}return t.length}var k=p;while(k<t.length&&/[0-9.]/.test(t[k]))k++;return k}
function __sqH(t,cv){var o='',b='',i=0;while(i<t.length){if(t[i]==='r'){if(b){o+=cv(b);b=''}var e=__sqE(t,i+1),n=t.slice(i+1,e);if(n.length>1&&n[0]==='('&&n[n.length-1]===')'&&__sqE(n,0)===n.length)n=n.slice(1,-1);o+='<span class="sqRt"><span class="sqRad">'+(n?__sqH(n,cv):'&nbsp;&nbsp;')+'</span></span>';i=e}else b+=t[i++]}return o+(b?cv(b):'')}
function __sqK(c,eq){if(eq&&c!==''&&!/^[0-9.]+$/.test(c))return{c:'r('+c+')',e:1};if(/^[0-9.]+$/.test(c))return{c:'r'+c,e:1};var m=c.match(/[0-9.]+$/);if(m)return{c:c.slice(0,c.length-m[0].length)+'r'+m[0],e:0};if(/\)$/.test(c)){var dd=0;for(var j=c.length-1;j>=0;j--){if(c[j]===')')dd++;else if(c[j]==='('&&!--dd)return{c:c.slice(0,j)+'r'+c.slice(j),e:0}}}return{c:c+'r',e:0}}
/* فتح وإغلاق وسحب */
const CD=d,PK=KEY+'-calc-pos';
function placeCalc(x,y){const w=CD.offsetWidth||300,h=CD.offsetHeight||420;x=Math.min(Math.max(4,x),innerWidth-w-4);y=Math.min(Math.max(4,y),innerHeight-h-4);CD.style.left=x+'px';CD.style.top=y+'px';return[x,y]}
function setBtn(){ob.setAttribute('aria-pressed',CD.open);ob.textContent=CD.open?'إغلاق الحاسبة':'الحاسبة'}
ob.addEventListener('click',()=>{if(CD.open){CD.close();setBtn();return}CD.show();let pos=null;try{pos=JSON.parse(localStorage.getItem(PK)||'null')}catch(e){}
 if(pos)placeCalc(pos[0],pos[1]);else placeCalc(16,innerHeight-CD.offsetHeight-90);setBtn()});
CD.querySelector('[data-cclose]').addEventListener('click',()=>{CD.close();setBtn()});
CD.addEventListener('close',setBtn);
{const hd=CD.querySelector('header');let sx,sy,ox,oy,drag=false;
 hd.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;hd.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=CD.offsetLeft;oy=CD.offsetTop;e.preventDefault()});
 hd.addEventListener('pointermove',e=>{if(drag)placeCalc(ox+e.clientX-sx,oy+e.clientY-sy)});
 const end=()=>{if(!drag)return;drag=false;try{localStorage.setItem(PK,JSON.stringify([CD.offsetLeft,CD.offsetTop]))}catch(e){}};
 hd.addEventListener('pointerup',end);hd.addEventListener('pointercancel',end);
 addEventListener('resize',()=>{if(CD.open)placeCalc(CD.offsetLeft,CD.offsetTop)})}
/* الحساب */
let cx='',justEq=false;
const SY={'*':'×','/':'÷','-':'−'};
const show=t=>t.split('').map(ch=>SY[ch]||ch).join('');
function evalExpr(str){let i=0;const peek=()=>str[i];
 const num=()=>{if(peek()==='('){i++;const v=add();if(peek()===')')i++;return v}
  if(peek()==='r'){i++;var q=num();if(q<0)throw 0;return Math.sqrt(q)}if(peek()==='-'){i++;return -num()}let j=i;while(i<str.length&&/[0-9.]/.test(str[i]))i++;if(j===i)throw 0;return parseFloat(str.slice(j,i))};
 const mul=()=>{let v=num();while(peek()==='*'||peek()==='/'||peek()==='r'){const o=peek()==='r'?'*':str[i++],w=num();v=o==='*'?v*w:v/w}return v};
 const add=()=>{let v=mul();while(peek()==='+'||peek()==='-'){const o=str[i++],w=mul();v=o==='+'?v+w:v-w}return v};
 const v=add();if(i<str.length)throw 0;return v}
function fmt(v){if(!isFinite(v))return '؟';return __dc(AR(Math.round(v*1e8)/1e8))}
function calcUpd(res){$('cEx').innerHTML=__sqH(cx,function(s){return __dc(AR(show(s)))});if(res!==undefined)$('cRs').innerHTML=res;else{try{$('cRs').innerHTML=cx?fmt(evalExpr(cx)):'٠'}catch(e){}}}
function press(k){var __g=__cg(cx,k,justEq,evalExpr);if(!__g)return;cx=__g.c;k=__g.k;justEq=__g.j;if(k==='r'){var s=__sqK(cx,justEq);cx=s.c;justEq=false;if(s.e){press('=');return}k=''}else if(/^[+*\/]$/.test(k)&&/r$/.test(cx))cx=cx.slice(0,-1);
 if(k==='C'){cx='';justEq=false;$('cEx').textContent='';$('cRs').innerHTML='٠';return}
 if(k==='B'){cx=cx.slice(0,-1);justEq=false;calcUpd();return}
 if(k==='='){try{const v=evalExpr(cx);$('cEx').innerHTML=__sqH(cx,function(s){return __dc(AR(show(s)))})+' =';$('cRs').innerHTML=fmt(v);cx=isFinite(v)?String(Math.round(v*1e8)/1e8):'';justEq=true}catch(e){$('cRs').innerHTML='؟'}return}
 if(k==='('){const o=(cx.match(/\(/g)||[]).length,c=(cx.match(/\)/g)||[]).length;k=(o>c&&/[0-9)]$/.test(cx))?')':'(';}
 if(justEq&&/[0-9.]/.test(k[0]))cx='';justEq=false;
 if(/[+\-*\/]/.test(k)&&/[+\-*\/]$/.test(cx)&&k!=='-')cx=cx.slice(0,-1);
 cx+=k;calcUpd()}
$('ckeys').addEventListener('click',e=>{const b=e.target.closest('button');if(b)press(b.dataset.k)});
CD.addEventListener('keydown',e=>{const m={'Enter':'=','Backspace':'B','Escape':null,'x':'*','X':'*','R':'r','√':'r'};let k=e.key in m?m[e.key]:e.key;
 k=EN(k||'')||k;if(k&&/^[0-9.+\-*\/()=BCr]$/.test(k)){e.preventDefault();press(k==='('||k===')'?'(':k)}});
})();
