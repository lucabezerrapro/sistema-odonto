/* ── SHARED DATA ── */
const PATIENTS = [
  { id:'#0042', name:'Ana Paula Costa',     init:'AC', bg:'var(--purple-soft)', fg:'#5038C0',
    tags:[{l:'Clareamento',c:'tag-purple'},{l:'Convênio',c:'tag-blue'}],
    next:'22 abr · Clareamento', phone:'(87) 98765-0001', age:'34 anos',
    plan:'OdontoPrev', allergy:'Nenhuma',
    hist:[{proc:'Clareamento',date:'08 abr 2026',val:'R$ 650',col:'#7C68E8'},
          {proc:'Limpeza',date:'10 jan 2026',val:'R$ 180',col:'#2E9E72'},
          {proc:'Consulta',date:'03 out 2025',val:'R$ 120',col:'#3A82D4'}]},
  { id:'#0097', name:'Carlos Eduardo Neves', init:'CN', bg:'var(--mint)',        fg:'var(--mint-deep)',
    tags:[{l:'Implante',c:'tag-green'},{l:'Particular',c:'tag-blue'}],
    next:'29 abr · Consulta', phone:'(87) 98765-0002', age:'47 anos',
    plan:'Particular', allergy:'Dipirona',
    hist:[{proc:'Consulta',date:'17 abr 2026',val:'R$ 120',col:'#2E9E72'},
          {proc:'Implante',date:'15 mar 2026',val:'R$ 2.800',col:'#3A82D4'}]},
  { id:'#0118', name:'Beatriz Ferreira',     init:'BF', bg:'var(--accent-light)', fg:'#A03010',
    tags:[{l:'Extração',c:'tag-orange'},{l:'Convênio',c:'tag-blue'}],
    next:'17 abr · Extração', phone:'(87) 98765-0003', age:'29 anos',
    plan:'Amil', allergy:'Nenhuma',
    hist:[{proc:'Extração',date:'17 abr 2026',val:'R$ 220',col:'#F07050'},
          {proc:'Limpeza',date:'20 fev 2026',val:'R$ 180',col:'#2E9E72'}]},
  { id:'#0155', name:'Pedro Henrique Lima',  init:'PL', bg:'var(--blue-soft)',   fg:'#1858A0',
    tags:[{l:'Ortodontia',c:'tag-blue'},{l:'Particular',c:'tag-green'}],
    next:'17 abr · Ortodontia', phone:'(87) 98765-0004', age:'22 anos',
    plan:'Particular', allergy:'Nenhuma',
    hist:[{proc:'Ortodontia',date:'17 abr 2026',val:'R$ 380',col:'#3A82D4'},
          {proc:'Ortodontia',date:'17 mar 2026',val:'R$ 380',col:'#3A82D4'},
          {proc:'Consulta',date:'05 jan 2026',val:'R$ 120',col:'#2E9E72'}]},
  { id:'#0162', name:'Mariana Santos',       init:'MS', bg:'var(--mint)',        fg:'var(--mint-deep)',
    tags:[{l:'Implante',c:'tag-green'},{l:'Particular',c:'tag-blue'}],
    next:'17 abr · Implante', phone:'(87) 98765-0005', age:'41 anos',
    plan:'Particular', allergy:'Penicilina',
    hist:[{proc:'Implante',date:'17 abr 2026',val:'R$ 2.800',col:'#3A82D4'},
          {proc:'Avaliação',date:'10 abr 2026',val:'R$ 0',col:'#2E9E72'}]},
  { id:'#0178', name:'João Rodrigues',       init:'JR', bg:'var(--accent-light)', fg:'#A03010',
    tags:[{l:'Canal',c:'tag-orange'},{l:'Convênio',c:'tag-blue'}],
    next:'18 abr · Canal', phone:'(87) 98765-0006', age:'55 anos',
    plan:'Bradesco Saúde', allergy:'AAS',
    hist:[{proc:'Canal',date:'18 abr 2026',val:'R$ 890',col:'#F07050'},
          {proc:'Limpeza',date:'12 jan 2026',val:'R$ 180',col:'#2E9E72'}]},
  { id:'#0201', name:'Luiza Mendes',         init:'LM', bg:'var(--purple-soft)', fg:'#5038C0',
    tags:[{l:'Limpeza',c:'tag-purple'},{l:'Particular',c:'tag-green'}],
    next:'18 abr · Limpeza', phone:'(87) 98765-0007', age:'26 anos',
    plan:'Particular', allergy:'Nenhuma',
    hist:[{proc:'Limpeza',date:'18 abr 2026',val:'R$ 180',col:'#2E9E72'},
          {proc:'Limpeza',date:'18 out 2025',val:'R$ 180',col:'#2E9E72'}]},
  { id:'#0215', name:'Roberto Almeida',      init:'RA', bg:'var(--blue-soft)',   fg:'#1858A0',
    tags:[{l:'Clareamento',c:'tag-blue'},{l:'Convênio',c:'tag-green'}],
    next:'20 abr · Clareamento', phone:'(87) 98765-0008', age:'38 anos',
    plan:'SulAmérica', allergy:'Nenhuma',
    hist:[{proc:'Clareamento',date:'20 abr 2026',val:'R$ 650',col:'#3A82D4'}]},
  { id:'#0230', name:'Daniela Martins',      init:'DM', bg:'var(--amber-soft)',  fg:'#8B5A00',
    tags:[{l:'Consulta',c:'tag-amber'},{l:'Particular',c:'tag-green'}],
    next:'21 abr · Consulta', phone:'(87) 98765-0009', age:'31 anos',
    plan:'Particular', allergy:'Nenhuma',
    hist:[]},
  { id:'#0244', name:'Fernanda Oliveira',    init:'FO', bg:'var(--mint)',        fg:'var(--mint-deep)',
    tags:[{l:'Limpeza',c:'tag-green'},{l:'Convênio',c:'tag-blue'}],
    next:'17 abr · Limpeza', phone:'(87) 98765-0010', age:'44 anos',
    plan:'Unimed', allergy:'Nenhuma',
    hist:[{proc:'Limpeza',date:'17 abr 2026',val:'R$ 0',col:'#2E9E72'},
          {proc:'Restauração',date:'11 fev 2026',val:'R$ 280',col:'#3A82D4'}]},
];

/* ── MOBILE SIDEBAR ── */
function initSidebar() {
  const sidebar  = document.querySelector('.sidebar');
  const overlay  = document.querySelector('.sidebar-overlay');
  const hamburger = document.querySelector('.hamburger');
  if (!sidebar || !hamburger) return;

  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });

  overlay && overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
}

/* ── TOAST ── */
let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  const txt = document.getElementById('toast-text');
  const t   = document.getElementById('toast');
  if (!txt || !t) return;
  txt.innerHTML = msg;
  t.classList.add('show');
  toastTimer = setTimeout(hideToast, 4500);
}
function hideToast() {
  const t = document.getElementById('toast');
  if (t) t.classList.remove('show');
}

/* ── MODALS ── */
function openModal(id) {
  const el = document.getElementById('overlay-' + id);
  if (el) el.classList.add('open');
}
function closeModal(id) {
  const el = document.getElementById('overlay-' + id);
  if (el) el.classList.remove('open');
}
function maybeClose(id, e) {
  if (e.target === e.currentTarget) closeModal(id);
}

function toggleChip(el, groupId) {
  const grpId = groupId || 'proc-chips';
  document.querySelectorAll('#' + grpId + ' .chip').forEach(c => c.classList.remove('on'));
  el.classList.add('on');
}

function confirmApt() {
  const pt   = document.getElementById('apt-patient')?.value || 'Paciente';
  const time = document.getElementById('apt-time')?.value || '';
  const date = document.getElementById('apt-date')?.value || '';
  const proc = document.querySelector('#proc-chips .chip.on')?.textContent || 'Consulta';
  closeModal('apt');
  showToast(`<strong>${pt || 'Paciente'}</strong> agendado(a) para ${date} às ${time} — ${proc}`);
  const badge = document.getElementById('agenda-badge');
  if (badge) badge.textContent = parseInt(badge.textContent) + 1;
}

function confirmNewPt() {
  const name = document.getElementById('np-name')?.value.trim() || 'Novo Paciente';
  closeModal('newpt');
  showToast(`Paciente <strong>${name}</strong> cadastrado com sucesso!`);
}

/* ── PATIENT MODAL ── */
function openPtModal(pt) {
  const body = document.getElementById('pt-modal-body');
  if (!body) return;
  body.innerHTML = `
    <div class="pt-modal-banner">
      <div class="pt-modal-avatar" style="background:${pt.bg};color:${pt.fg}">${pt.init}</div>
      <div>
        <div class="pt-modal-name">${pt.name}</div>
        <div class="pt-modal-id">${pt.id} · ${pt.age}</div>
      </div>
      <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap">
        ${pt.tags.map(t => `<span class="tag ${t.c}">${t.l}</span>`).join('')}
      </div>
    </div>
    <div class="pt-detail-grid">
      <div class="pt-detail-item"><label>Telefone</label><p>${pt.phone}</p></div>
      <div class="pt-detail-item"><label>Convênio</label><p>${pt.plan}</p></div>
      <div class="pt-detail-item"><label>Próxima consulta</label><p style="color:var(--mint-dark);font-weight:600">${pt.next}</p></div>
      <div class="pt-detail-item"><label>Alergias</label><p style="color:${pt.allergy!=='Nenhuma'?'var(--accent)':'inherit'}">${pt.allergy}</p></div>
    </div>
    <div style="font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;color:var(--text-light);margin-bottom:10px">Histórico de procedimentos</div>
    <div class="history-list">
      ${pt.hist.length ? pt.hist.map(h => `
        <div class="hist-item">
          <div class="hist-dot" style="background:${h.col}"></div>
          <div class="hist-info">
            <div class="hist-proc">${h.proc}</div>
            <div class="hist-date">${h.date}</div>
          </div>
          <div class="hist-val">${h.val}</div>
        </div>
      `).join('') : `<div class="empty-state" style="padding:24px 0"><p>Nenhum procedimento registrado</p></div>`}
    </div>
  `;
  openModal('pt');
}

/* ── MINI CALENDAR ── */
let calDate = new Date(2026, 3, 1);
const APT_DAYS = [3,7,9,11,14,17,18,21,23,25,28,30];
const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

function renderCal() {
  const label = document.getElementById('mc-label');
  const days  = document.getElementById('mc-days');
  if (!label || !days) return;

  label.textContent = MONTHS[calDate.getMonth()] + ' ' + calDate.getFullYear();
  const firstDay   = new Date(calDate.getFullYear(), calDate.getMonth(), 1).getDay();
  const daysInMon  = new Date(calDate.getFullYear(), calDate.getMonth()+1, 0).getDate();
  const daysInPrev = new Date(calDate.getFullYear(), calDate.getMonth(), 0).getDate();
  let html = '';

  for (let i = firstDay-1; i >= 0; i--)
    html += `<div class="mc-day other">${daysInPrev-i}</div>`;

  for (let d = 1; d <= daysInMon; d++) {
    const isToday = d===17 && calDate.getMonth()===3 && calDate.getFullYear()===2026;
    const hasApt  = APT_DAYS.includes(d) && calDate.getMonth()===3 && calDate.getFullYear()===2026;
    html += `<div class="mc-day ${isToday?'today':''} ${hasApt?'has-apt':''}" onclick="selectDay(this)">${d}</div>`;
  }

  const filled = firstDay + daysInMon;
  const remain = filled % 7 ? 7 - (filled%7) : 0;
  for (let d = 1; d <= remain; d++) html += `<div class="mc-day other">${d}</div>`;

  days.innerHTML = html;
}

function calNav(dir) {
  calDate.setMonth(calDate.getMonth() + dir);
  renderCal();
}

function selectDay(el) {
  document.querySelectorAll('.mc-day').forEach(d => {
    if (!d.classList.contains('today')) d.classList.remove('selected');
  });
  el.classList.toggle('selected');
}

/* ── PATIENTS GRID ── */
function renderPtGrid(list) {
  const grid = document.getElementById('pt-grid');
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      </svg>
      <p>Nenhum paciente encontrado</p>
    </div>`;
    return;
  }
  grid.innerHTML = list.map(pt => `
    <div class="pt-card" onclick='openPtModal(${JSON.stringify(pt).replace(/'/g,"\\'")} )'>
      <div class="pt-top">
        <div class="pt-avatar" style="background:${pt.bg};color:${pt.fg}">${pt.init}</div>
        <div><div class="pt-name">${pt.name}</div><div class="pt-id">${pt.id}</div></div>
      </div>
      <div class="pt-divider"></div>
      <div class="pt-tags">${pt.tags.map(t=>`<span class="tag ${t.c}">${t.l}</span>`).join('')}</div>
      <div class="pt-next">Próxima: <span>${pt.next}</span></div>
    </div>
  `).join('');
}

function filterPt(q) {
  const f = PATIENTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.id.includes(q) ||
    p.tags.some(t => t.l.toLowerCase().includes(q.toLowerCase()))
  );
  renderPtGrid(f);
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  renderCal();
  renderPtGrid(PATIENTS);
});
