/* ============================================================ FSA TUTORIALS PAGE (fs-tut) ============================================================ */
// Loaded after app_fs2.js. Page with the official tutorial sheets 1–5 (FS_TUTS in data_fs_tut.js): answer box, reveal, self-rating.
// State: fs-tut-state {"n-id": 1|.5|0}, fs-tut-ans {"n-id": text}, fs-tut-sel = selected sheet.
FS_NAV[1].items.splice(1, 0, {id:'fs-tut', label:'Tutorials TUT 1–5 (official solutions)', icon:'doc'});

function fsTutState(){ return ls('fs-tut-state', {}); }
function fsTutScore(tu){ const st = fsTutState(); const v = tu.tasks.map(k=>st[tu.n+'-'+k.id]).filter(x=>x!=null); return v.length ? v.reduce((a,b)=>a+b,0)/v.length : null; }

function buildFSTut(){
  registerPage('fs-tut', (div)=>{
    const nTasks = FS_TUTS.reduce((n,tu)=>n+tu.tasks.length,0);
    div.innerHTML = `<div class="page-header"><div class="eyebrow">${icon('doc')} Practice · tutorial sheets</div><h2>Tutorials TUT 1–${FS_TUTS.length}</h2><p>All ${nTasks} tasks of the FSA tutorial sheets with the official solutions from Canvas. Write your answer first, then reveal and rate yourself. Tables that are only images in the official PDF are computed here and marked.</p></div>
      <div class="page-body">
        <div class="chip-row bk-filter fs-tut-chips"></div>
        <div class="fs-tut-body"></div>
      </div>`;
    const chips = div.querySelector('.fs-tut-chips'), body = div.querySelector('.fs-tut-body');
    let sel = ls('fs-tut-sel', 1);
    const drawChips = ()=>{ chips.innerHTML = FS_TUTS.map(tu=>{ const r = fsTutScore(tu); return `<button class="chip${tu.n===sel?' active':''}" data-n="${tu.n}">TUT ${tu.n}${r!=null?` · ${Math.round(r*100)}%`:''}</button>`; }).join(''); };
    const rateRow = key=>{ const v = fsTutState()[key]; return `<div class="bk-rate"><span>How did you do?</span>${[[1,'Got it'],[.5,'Partly'],[0,'Not yet']].map(([val,l])=>`<button class="chip${v===val?' active':''}" data-rate="${val}">${l}</button>`).join('')}</div>`; };
    const show = n=>{
      sel = n || sel; lsSet('fs-tut-sel', sel);
      const tu = FS_TUTS.find(x=>x.n===sel) || FS_TUTS[0];
      const t = FS_TOPICS.find(x=>x.id===tu.topic);
      const answers = ls('fs-tut-ans', {});
      drawChips();
      body.innerHTML = `<div class="bk-tut-head"><h3>TUT ${tu.n} · ${esc(tu.title)}</h3><div class="chip-row"><span class="st-src off">✓ Official solution (Canvas)</span>${t?`<button class="chip" onclick="navTo('${t.id}')">Chapter ${t.ch} · ${esc(t.title)}</button>`:''}</div></div>
        <div class="bk-tut-intro glass">${bkRich(tu.intro)}</div>
        ${tu.tasks.map(k=>{ const key = tu.n+'-'+k.id; return `<div class="drill-card glass bk-tut-task" data-key="${key}">
          <div class="bk-tut-q">${tutQ(bkRich(k.q))}</div>
          <textarea class="bk-tut-ans" rows="3" placeholder="Your answer (saved on this device)">${esc(answers[key]||'')}</textarea>
          <div class="ans-actions"><button class="btn" data-a="sol">Show solution</button></div>
          <div class="bk-tut-sol" hidden>${bkRich(k.sol)}${k.warn?`<div class="bk-warn"><b>Note:</b> ${esc(k.warn)}</div>`:''}${rateRow(key)}</div>
        </div>`; }).join('')}`;
    };
    body.addEventListener('input', ev=>{ const ta = ev.target.closest('.bk-tut-ans'); if(!ta) return; const a = ls('fs-tut-ans', {}); a[ta.closest('.bk-tut-task').dataset.key] = ta.value; lsSet('fs-tut-ans', a); });
    body.addEventListener('click', ev=>{
      const task = ev.target.closest('.bk-tut-task'); if(!task) return;
      const b = ev.target.closest('[data-a],[data-rate]'); if(!b) return;
      if(b.dataset.a==='sol'){ const s = task.querySelector('.bk-tut-sol'); s.hidden = !s.hidden; b.textContent = s.hidden ? 'Show solution' : 'Hide solution'; }
      if(b.dataset.rate!=null){ const st = fsTutState(); st[task.dataset.key] = +b.dataset.rate; lsSet('fs-tut-state', st); task.querySelectorAll('[data-rate]').forEach(c=>c.classList.toggle('active', c===b)); drawChips(); }
    });
    chips.addEventListener('click', ev=>{ const c = ev.target.closest('.chip'); if(!c) return; show(+c.dataset.n); window.scrollTo({top:0, behavior:'smooth'}); });
    show(sel);
  });
}

const __planItemPoolFS3 = planItemPool;
planItemPool = function(){
  const items = __planItemPoolFS3();
  FS_TUTS.forEach(tu=>{ const r = fsTutScore(tu); items.push({subj:'fs', label:`Tutorial ${tu.n} — ${tu.title} (official solutions)`, page:'fs-tut', weight:r==null ? .8 : Math.max(.2, 1-r), size:tu.tasks.length, large:false, prio:r==null}); });
  return items;
};
