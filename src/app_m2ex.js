/* ============================================================ MATH II WEEKLY EXERCISES (m2-ex) ============================================================ */
// Official weekly exercise sheets with "Pointers to the solution" (Week 1–6 from Canvas), cut per exercise by src/ex.py → ex/*.png.
// State m2-ex-state {id: 'ok'|'half'|'bad'}; reuses the Problem Bank card styles and loadBankImgs().
const M2_EX_WEEKS = {1:['Vectors & matrices','m2-2'],2:['Linear equation systems & Gauss','m2-3'],3:['Underdetermined systems & basic solutions','m2-3'],4:['Inverses & determinants','m2-4'],5:['Quadratic forms, Hessian, eigenvalues, Lagrange','m2-6'],6:['Simplex & linear optimization','m2-7']};
M2_NAV[2].items.splice(M2_NAV[2].items.findIndex(i=>i.id==='m2-bank')+1, 0, {id:'m2-ex', label:'Weekly Exercises Week 1–6', icon:'quiz'});
function m2ExState(){ return ls('m2-ex-state', {}); }
let m2ExWeek = 0;
function buildM2Ex(){
  registerPage('m2-ex', (div)=>{
    div.innerHTML = `<div class="page-header"><div class="eyebrow">${icon('quiz')} Practice</div><h2>Weekly Exercises Week 1–6</h2>
        <p>All ${M2_EX.length} exercises of Rülke's weekly sheets, cut straight from the official PDFs with the "Pointers to the solution". Solve on paper, then reveal. Exercises marked "tutorial" have no written solution (discussed in class); "not in exam" are the sheet's own additional exercises.</p></div>
      <div class="page-body"><div class="chip-row bank-types m2ex-weeks"></div><div class="bank-controls"><label><input type="checkbox" class="m2ex-open"> only unsolved / needs work</label><label><input type="checkbox" class="m2ex-extra" checked> hide "not in exam"</label><span class="m2ex-count" style="color:var(--ink-soft)"></span></div><div class="bank-list m2ex-list"></div></div>`;
    const render = ()=>{
      const st = m2ExState();
      div.querySelector('.m2ex-weeks').innerHTML = `<button class="chip${!m2ExWeek?' active':''}" data-w="0">All (${M2_EX.length})</button>` + Object.entries(M2_EX_WEEKS).map(([w,[l]])=>{ const xs = M2_EX.filter(e=>e.week==w); const done = xs.filter(e=>st[e.id]==='ok').length; return `<button class="chip${m2ExWeek==w?' active':''}" data-w="${w}">Week ${w} · ${esc(l)} (${done}/${xs.length})</button>`; }).join('');
      const onlyOpen = div.querySelector('.m2ex-open').checked, hideExtra = div.querySelector('.m2ex-extra').checked;
      const list = M2_EX.filter(e=>(!m2ExWeek || e.week==m2ExWeek) && (!onlyOpen || st[e.id]!=='ok') && (!hideExtra || !e.extra));
      div.querySelector('.m2ex-count').textContent = `${list.length} exercises`;
      div.querySelector('.m2ex-list').innerHTML = list.map(e=>`
        <div class="bank-card ${st[e.id]||''}" data-id="${e.id}"><details>
          <summary><span class="bank-exam">Week ${e.week}</span><span class="bank-title">Ex. ${e.n}: ${esc(e.title)}</span><span class="bank-pts">${e.extra?'not in exam':e.nosol?'tutorial':''}</span><span class="bank-status">${st[e.id]==='ok'?'✓ solved':st[e.id]==='half'?'≈ partly':st[e.id]==='bad'?'✗ needs work':''}</span></summary>
          <div class="bank-body">
            <img class="bank-img" data-src="${e.q}" alt="Week ${e.week} exercise ${e.n}">
            ${e.a?`<div class="ans-actions"><button class="btn ghost" data-bact="sol">Show official solution</button></div><div class="bank-sol" hidden><img class="bank-img" data-src="${e.a}" alt="Solution"></div>`:`<div class="exam-note">No written solution — discussed in the tutorial.</div>`}
            <div class="ans-actions bank-rate"><span>How did it go?</span><button class="btn ghost" data-rate="ok">✓ Solved</button><button class="btn ghost" data-rate="half">≈ Partly</button><button class="btn ghost" data-rate="bad">✗ Needs work</button></div>
          </div></details></div>`).join('') || '<p style="color:var(--ink-soft)">Nothing left here — well done.</p>';
    };
    div.addEventListener('click', ev=>{
      const chip = ev.target.closest('.m2ex-weeks .chip'); if(chip){ m2ExWeek = +chip.dataset.w; render(); return; }
      const card = ev.target.closest('.bank-card'); if(!card) return;
      if(ev.target.closest('summary')) setTimeout(()=>loadBankImgs(card), 0);
      const sb = ev.target.closest('[data-bact="sol"]');
      if(sb){ const s = card.querySelector('.bank-sol'); s.hidden = !s.hidden; sb.textContent = s.hidden ? 'Show official solution' : 'Hide solution'; loadBankImgs(card); }
      const rb = ev.target.closest('[data-rate]');
      if(rb){ const st = m2ExState(); st[card.dataset.id] = rb.dataset.rate; lsSet('m2-ex-state', st); const open = card.dataset.id; render(); const c2 = div.querySelector(`.bank-card[data-id="${open}"]`); if(c2){ c2.querySelector('details').open = true; loadBankImgs(c2); } }
    });
    div.querySelector('.m2ex-open').addEventListener('change', render);
    div.querySelector('.m2ex-extra').addEventListener('change', render);
    render();
  });
}
const __planItemPoolM2EX = planItemPool;
planItemPool = function(){
  const items = __planItemPoolM2EX(); const st = m2ExState();
  Object.entries(M2_EX_WEEKS).forEach(([w,[l]])=>{ const xs = M2_EX.filter(e=>e.week==w && !e.extra); const ok = xs.filter(e=>st[e.id]==='ok').length; items.push({subj:'m2', label:`Weekly Exercises Week ${w} — ${l}`, page:'m2-ex', weight:xs.length ? Math.max(.2, 1-ok/xs.length) : .5, size:xs.length, large:false, prio:false}); });
  return items;
};
