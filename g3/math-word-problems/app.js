(function(){
const D = window.WP, KEY = 'g3wp-ch' + D.chapter + '-v3';
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = s => String(s).replace(/[0-9]/g, d => AR[d]);
const norm = s => String(s).trim()
  .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
  .replace(/[\s,٬،.٫']/g, '');
const LET = ['أ','ب','جـ','د','هـ','و'];
const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e) {} };

const main = document.getElementById('list');
const total = D.problems.reduce((a,p)=>a+p.parts.filter(q=>q.type!=='open').length,0);
let html = '', lastWhere = null, gi = 0;
D.problems.forEach((p, i) => {
  if (p.where !== lastWhere) { if (lastWhere !== null) html += '</section>'; gi++; html += `<section class="grp" id="g${gi}"><h2 class="gh"><span>${esc(p.where)}</span></h2>`; lastWhere = p.where; }
  html += `<article class="pb" data-sec="${esc(p.section)}" id="p-${p.id}">
  <div class="meta"><span class="no">${ar(i+1)}</span><span class="sec">${esc(p.section)}${p.num ? ' · رقم ' + esc(p.num) : ''}</span><span class="pg">ص ${ar(p.page)}</span></div>
  <p class="tx">${esc(p.text)}</p>`;
  if (p.fig) html += `<figure><img src="${p.fig}" alt="الشكل من الكتاب" loading="lazy"></figure>`;
  else if (p.table) {
    const t = p.table;
    html += '<div class="tw"><table>' + (t.caption ? `<caption>${esc(t.caption)}</caption>` : '') +
      (t.head && t.head.length ? '<tr>' + t.head.map(h => `<th>${esc(h)}</th>`).join('') + '</tr>' : '') +
      t.rows.map(r => '<tr>' + r.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>').join('') + '</table></div>';
  }
  p.parts.forEach((q, j) => {
    const id = p.id + '_' + j;
    html += `<div class="pt" data-id="${id}" data-p="${i}" data-j="${j}">`;
    if (q.prompt) html += `<p class="pr">${p.parts.length > 1 ? '<b>' + ar(j+1) + ')</b> ' : ''}${esc(q.prompt)}</p>`;
    if (q.type === 'num') {
      html += `<div class="ans"><input inputmode="numeric" autocomplete="off" placeholder="إجابتك" aria-label="إجابتك"><span class="un">${esc(q.unit || '')}</span><button class="ck">تحقّقي</button></div>`;
    } else if (q.type === 'choice') {
      html += '<div class="ops">' + q.options.map((o,k) => `<button class="op" data-k="${k}">${q.options.length >= 3 ? '<b>' + LET[k] + '</b> ' : ''}${esc(o)}</button>`).join('') + '</div>';
    } else {
      html += `<textarea rows="2" placeholder="اكتبي إجابتك هنا أو في دفترك"></textarea><button class="ck mdl">قارني بالإجابة النموذجية</button>`;
    }
    html += `<div class="fb" aria-live="polite"></div><div class="sol" hidden>${q.type==='open' && q.model ? `<p class="model"><b>الإجابة النموذجية:</b> ${esc(q.model)}</p>` : ''}${(q.steps||[]).length ? '<ol>' + q.steps.map(s => `<li>${esc(s)}</li>`).join('') + '</ol>' : ''}${q.final ? `<p class="fin">✔ ${esc(q.final)}</p>` : ''}</div>`;
    if (q.type !== 'open') html += '<button class="show">أظهري الحل</button>';
    html += '</div>';
  });
  html += '</article>';
});
html += '</section>';
main.innerHTML = html;

function progress() {
  let ok = 0; for (const k in st) if (st[k] && st[k].ok) ok++;
  document.getElementById('bar').style.width = (total ? ok * 100 / total : 0) + '%';
  document.getElementById('cnt').textContent = ar(ok) + ' من ' + ar(total);
}
function reveal(el) { el.querySelector('.sol').hidden = false; const b = el.querySelector('.show'); if (b) b.hidden = true; }
function mark(el, ok, msg) {
  const fb = el.querySelector('.fb'); fb.className = 'fb ' + (ok ? 'good' : 'bad'); fb.textContent = msg;
}
function accepted(q) { return [].concat(q.answer).map(Number); }
function onNum(el, q, fromLoad) {
  const inp = el.querySelector('input'), v = norm(inp.value), id = el.dataset.id;
  if (!v) { mark(el, false, 'اكتبي الإجابة أولًا'); return; }
  const good = /^-?\d+$/.test(v) && accepted(q).includes(Number(v));
  const s = st[id] || {tries: 0};
  if (!fromLoad) s.tries++;
  s.v = inp.value; s.ok = good; st[id] = s; save();
  if (good) { mark(el, true, 'أحسنتِ! إجابة صحيحة 🌟'); inp.classList.add('in-ok'); inp.classList.remove('in-no'); reveal(el); }
  else {
    inp.classList.add('in-no');
    if (s.tries >= 2) { mark(el, false, 'الإجابة الصحيحة: ' + ar(accepted(q)[0]) + (q.unit ? ' ' + q.unit : '')); reveal(el); }
    else mark(el, false, 'حاولي مرة ثانية' + (q.steps && q.steps[0] ? '، تلميح: ' + q.steps[0] : ''));
  }
  progress();
}
function onChoice(el, q, k, fromLoad) {
  const id = el.dataset.id, ok = k === q.correct || (q.also_correct || []).includes(k);
  el.querySelectorAll('.op').forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct || (q.also_correct || []).includes(i)) b.classList.add('right');
    if (i === k && !ok) b.classList.add('wrong');
  });
  if (!fromLoad) { st[id] = {k: k, ok: ok}; save(); }
  mark(el, ok, ok ? 'أحسنتِ! إجابة صحيحة 🌟' : 'الإجابة الصحيحة: ' + q.options[q.correct]);
  reveal(el); progress();
}
main.addEventListener('click', e => {
  const el = e.target.closest('.pt'); if (!el) return;
  const q = D.problems[+el.dataset.p].parts[+el.dataset.j];
  if (e.target.closest('.op')) onChoice(el, q, +e.target.closest('.op').dataset.k);
  else if (e.target.closest('.mdl')) { reveal(el); st[el.dataset.id] = {open: el.querySelector('textarea').value}; save(); }
  else if (e.target.closest('.ck')) onNum(el, q);
  else if (e.target.closest('.show')) reveal(el);
});
main.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('input')) { const el = e.target.closest('.pt'); onNum(el, D.problems[+el.dataset.p].parts[+el.dataset.j]); }
});
// restore saved answers
document.querySelectorAll('.pt').forEach(el => {
  const s = st[el.dataset.id]; if (!s) return;
  const q = D.problems[+el.dataset.p].parts[+el.dataset.j];
  if (q.type === 'num' && s.v != null) { el.querySelector('input').value = s.v; if (s.ok || s.tries >= 2) onNum(el, q, true); }
  else if (q.type === 'choice' && s.k != null) onChoice(el, q, s.k, true);
  else if (q.type === 'open' && s.open != null) { el.querySelector('textarea').value = s.open; reveal(el); }
});
// filters
const secs = [...new Set(D.problems.map(p => p.section))];
const fl = document.getElementById('flt');
fl.innerHTML = '<button class="on" data-s="">الكل (' + ar(D.problems.length) + ')</button>' +
  secs.map(s => `<button data-s="${esc(s)}">${esc(s)} (${ar(D.problems.filter(p=>p.section===s).length)})</button>`).join('');
fl.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  fl.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  const s = b.dataset.s;
  document.querySelectorAll('.pb').forEach(a => a.hidden = !!s && a.dataset.sec !== s);
  document.querySelectorAll('.grp').forEach(g => g.hidden = ![...g.querySelectorAll('.pb')].some(a => !a.hidden));
});
document.getElementById('reset').addEventListener('click', () => {
  if (!confirm('تمسحين كل إجاباتك في هذا الفصل وتبدئين من جديد؟')) return;
  st = {}; save(); location.reload();
});
progress();
})();
