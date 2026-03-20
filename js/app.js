// ── APP.JS — Helpers, Login, Navegação, Toast ────────────────────────

// ── HELPERS ──────────────────────────────────────────────────────────
function today() { return new Date().toISOString().slice(0, 10); }
function nextDay(d, n) { const dt = new Date(d + 'T12:00'); dt.setDate(dt.getDate() + n); return dt.toISOString().slice(0, 10); }
function prevDay(d, n) { return nextDay(d, -n); }
function brl(v) { return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2 }); }
function fmtDate(d) { if (!d) return ''; const [y, m, day] = d.split('-'); return `${day}/${m}/${y}`; }
function curMonth() { return today().slice(0, 7); }
function isToday(d) { return d === today(); }
function isThisMonth(d) { return d && d.startsWith(curMonth()); }

// ── BADGES ───────────────────────────────────────────────────────────
function badgeStatus(s) {
  const map  = { Pago: 'pago', Pendente: 'pendente', Vencido: 'vencido' };
  const icon = { Pago: 'check-circle', Pendente: 'clock', Vencido: 'exclamation-octagon' };
  return `<span class="badge ${map[s] || 'pendente'}"><i class="bi bi-${icon[s] || 'clock'}"></i>${s}</span>`;
}
function badgeCR(s) {
  if (s === 'Recebido') return `<span class="badge recebido"><i class="bi bi-check-circle"></i>Recebido</span>`;
  return `<span class="badge aguardando"><i class="bi bi-hourglass-split"></i>Aguardando</span>`;
}

// ── LOGIN ─────────────────────────────────────────────────────────────
function doLogin() {
  const u = document.getElementById('l-user').value.trim();
  const p = document.getElementById('l-pass').value.trim();
  if (u === 'admin' && p === 'admin123') {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    init();
  } else {
    document.getElementById('login-err').style.display = 'block';
  }
}

function doLogout() {
  document.getElementById('app').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('l-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });
});

// ── NAV ───────────────────────────────────────────────────────────────
function nav(sec) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('sec-' + sec).classList.add('active');
  event.currentTarget.classList.add('active');
  if (sec === 'dashboard')  renderDashboard();
  if (sec === 'entradas')   renderEntradas();
  if (sec === 'saidas')     renderSaidas();
  if (sec === 'receber')    renderReceber();
  if (sec === 'pagar')      renderPagar();
  if (sec === 'relatorios') renderRelatorios();
}

// ── TOAST ─────────────────────────────────────────────────────────────
function toast(msg, type = 'ok') {
  const el = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  el.className = 'toast ' + type + ' show';
  setTimeout(() => el.classList.remove('show'), 3000);
}

// ── INIT ─────────────────────────────────────────────────────────────
function init() { renderDashboard(); }
