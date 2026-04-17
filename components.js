/* ── SHARED SIDEBAR HTML ── */
/* Inject with: document.body.insertAdjacentHTML('afterbegin', sidebarHTML(activePage)) */

function sidebarHTML(active) {
  const pages = [
    { id:'dashboard', label:'Dashboard', icon:`<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>`, href:'index.html', section:'main' },
    { id:'agenda',    label:'Agenda',    icon:`<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`, href:'agenda.html', badge:'8', section:'main' },
    { id:'patients',  label:'Pacientes', icon:`<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`, href:'pacientes.html', section:'main' },
    { id:'services',  label:'Procedimentos', icon:`<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>`, href:'procedimentos.html', section:'main' },
    { id:'reports',   label:'Relatórios', icon:`<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>`, href:'relatorios.html', section:'gestao' },
    { id:'config',    label:'Configurações', icon:`<circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M21 12h-2M5 12H3M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M12 21v-2M12 5V3"/>`, href:'configuracoes.html', section:'gestao' },
  ];

  const navItems = pages.map(p => {
    const isActive = p.id === active;
    const badge = p.badge ? `<span class="nav-badge" id="agenda-badge">${p.badge}</span>` : '';
    const sectionLabel = p.section === 'gestao' && p.id === 'reports'
      ? `<div class="nav-section-label">Gestão</div>` : '';
    return `${sectionLabel}
    <a class="nav-item ${isActive ? 'active' : ''}" href="${p.href}">
      <svg class="icon" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">${p.icon}</svg>
      ${p.label}${badge}
    </a>`;
  }).join('\n');

  return `
  <div class="sidebar-overlay"></div>
  <nav class="sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 3.2 1.5 6.05 3.85 7.9L12 22l6.15-2.1C20.5 18.05 22 15.2 22 12 22 6.48 17.52 2 12 2z"/>
          <path d="M8 12h8M12 8v8"/>
        </svg>
      </div>
      <div class="brand-name">DentalCare</div>
      <div class="brand-tagline">Sistema de Agendamento</div>
    </div>
    <div class="nav-section-label">Principal</div>
    ${navItems}
    <div class="sidebar-footer">
      <div class="doctor-chip">
        <div class="doctor-avatar">RS</div>
        <div class="doctor-info">
          <div class="d-name">Dr. Rafael Souza</div>
          <div class="d-role">Clínico Geral</div>
        </div>
        <div class="doctor-caret">⌄</div>
      </div>
    </div>
  </nav>`;
}

/* ── MODALS HTML ── */
function aptModalHTML() {
  return `
  <div class="overlay" id="overlay-apt" onclick="maybeClose('apt', event)">
    <div class="modal">
      <div class="modal-head">
        <div class="modal-title">Novo Agendamento</div>
        <button class="modal-close" onclick="closeModal('apt')">×</button>
      </div>
      <div class="modal-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Paciente</label>
            <select class="form-input" id="apt-patient">
              <option value="">Selecione…</option>
              <option>Ana Paula Costa</option><option>Carlos Eduardo Neves</option>
              <option>Beatriz Ferreira</option><option>Pedro Henrique Lima</option>
              <option>Mariana Santos</option><option>João Rodrigues</option>
              <option>Luiza Mendes</option><option>Roberto Almeida</option>
              <option>Daniela Martins</option><option>Fernanda Oliveira</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Dentista</label>
            <select class="form-input">
              <option>Dr. Rafael Souza</option>
              <option>Dra. Camila Torres</option>
              <option>Dr. Bruno Alves</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Procedimento</label>
          <div class="chips" id="proc-chips">
            <button class="chip on" onclick="toggleChip(this)">Consulta</button>
            <button class="chip" onclick="toggleChip(this)">Limpeza</button>
            <button class="chip" onclick="toggleChip(this)">Clareamento</button>
            <button class="chip" onclick="toggleChip(this)">Extração</button>
            <button class="chip" onclick="toggleChip(this)">Canal</button>
            <button class="chip" onclick="toggleChip(this)">Ortodontia</button>
            <button class="chip" onclick="toggleChip(this)">Implante</button>
            <button class="chip" onclick="toggleChip(this)">Restauração</button>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Data</label>
            <input type="date" class="form-input" id="apt-date" value="2026-04-17">
          </div>
          <div class="form-group">
            <label class="form-label">Horário</label>
            <select class="form-input" id="apt-time">
              <option>08:00</option><option>08:30</option><option>09:00</option><option>09:30</option>
              <option>10:00</option><option>10:30</option><option>11:00</option><option>11:30</option>
              <option>13:00</option><option>13:30</option><option>14:00</option><option>14:30</option>
              <option>15:00</option><option>15:30</option><option>16:00</option><option>16:30</option>
              <option>17:00</option><option>17:30</option><option>18:00</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Duração</label>
            <select class="form-input">
              <option>30 minutos</option><option>45 minutos</option>
              <option selected>60 minutos</option><option>90 minutos</option><option>120 minutos</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Pagamento</label>
            <select class="form-input">
              <option>Particular</option><option>Convênio</option><option>Plano Odontológico</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Observações</label>
          <textarea class="form-input" rows="3" placeholder="Alergias, observações especiais…" style="resize:vertical;line-height:1.5"></textarea>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="closeModal('apt')">Cancelar</button>
        <button class="btn btn-primary" onclick="confirmApt()">
          <svg width="13" height="13" fill="none" stroke="white" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          Confirmar Agendamento
        </button>
      </div>
    </div>
  </div>`;
}

function newPtModalHTML() {
  return `
  <div class="overlay" id="overlay-newpt" onclick="maybeClose('newpt', event)">
    <div class="modal">
      <div class="modal-head">
        <div class="modal-title">Cadastrar Paciente</div>
        <button class="modal-close" onclick="closeModal('newpt')">×</button>
      </div>
      <div class="modal-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Nome completo</label>
            <input type="text" class="form-input" id="np-name" placeholder="Ex: Ana Paula Costa">
          </div>
          <div class="form-group">
            <label class="form-label">Data de nascimento</label>
            <input type="date" class="form-input">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">CPF</label>
            <input type="text" class="form-input" placeholder="000.000.000-00">
          </div>
          <div class="form-group">
            <label class="form-label">Telefone</label>
            <input type="text" class="form-input" placeholder="(87) 9 0000-0000">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">E-mail</label>
          <input type="email" class="form-input" placeholder="email@exemplo.com">
        </div>
        <div class="form-group">
          <label class="form-label">Endereço</label>
          <input type="text" class="form-input" placeholder="Rua, número, bairro, cidade">
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Convênio / Plano</label>
            <select class="form-input">
              <option value="">Particular</option>
              <option>Unimed</option><option>Bradesco Saúde</option>
              <option>SulAmérica</option><option>Amil</option><option>OdontoPrev</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Número do plano</label>
            <input type="text" class="form-input" placeholder="Opcional">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Alergias ou observações</label>
          <textarea class="form-input" rows="3" placeholder="Ex: Alergia à penicilina…" style="resize:vertical;line-height:1.5"></textarea>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="closeModal('newpt')">Cancelar</button>
        <button class="btn btn-primary" onclick="confirmNewPt()">
          <svg width="13" height="13" fill="none" stroke="white" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          Cadastrar Paciente
        </button>
      </div>
    </div>
  </div>`;
}

function ptModalHTML() {
  return `
  <div class="overlay" id="overlay-pt" onclick="maybeClose('pt', event)">
    <div class="modal">
      <div class="modal-head">
        <div class="modal-title">Ficha do Paciente</div>
        <button class="modal-close" onclick="closeModal('pt')">×</button>
      </div>
      <div class="modal-body" id="pt-modal-body"></div>
      <div class="modal-foot">
        <button class="btn btn-danger" onclick="closeModal('pt')">Arquivar</button>
        <button class="btn btn-ghost" onclick="closeModal('pt')">Fechar</button>
        <button class="btn btn-primary" onclick="closeModal('pt');openModal('apt')">
          <svg width="13" height="13" fill="none" stroke="white" stroke-width="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Novo Agendamento
        </button>
      </div>
    </div>
  </div>`;
}

function toastHTML() {
  return `
  <div class="toast" id="toast">
    <div class="toast-icon">
      <svg width="14" height="14" fill="none" stroke="white" stroke-width="2.5" viewBox="0 0 24 24">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    </div>
    <div class="toast-text" id="toast-text">Operação realizada!</div>
    <button class="toast-close" onclick="hideToast()">×</button>
  </div>`;
}

function topbarHTML(title, subtitle) {
  return `
  <header class="topbar">
    <button class="hamburger" id="hamburger">
      <span></span><span></span><span></span>
    </button>
    <div class="topbar-heading">
      <div class="topbar-title">${title}</div>
      <div class="topbar-subtitle">${subtitle || 'Sexta-feira, 17 de abril de 2026'}</div>
    </div>
    <div class="topbar-actions">
      <div class="topbar-search">
        <span class="search-icon">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </span>
        <input type="text" placeholder="Buscar…">
      </div>
      <button class="btn btn-ghost" onclick="openModal('apt')">
        <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        <span>Novo Agendamento</span>
      </button>
      <button class="icon-btn" title="Notificações">
        <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        <div class="notif-dot"></div>
      </button>
    </div>
  </header>`;
}
