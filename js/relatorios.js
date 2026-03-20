// ── RELATORIOS.JS — Relatórios financeiros ───────────────────────────
let chartCat;

function renderRelatorios() {
  const entradas = data.entradas;
  const saidas   = data.saidas;

  const totalEnt = entradas.reduce((s, e) => s + e.val, 0);
  const totalSai = saidas.reduce((s, e) => s + e.val, 0);
  const saldo    = totalEnt - totalSai;
  const maiorEnt = entradas.length ? Math.max(...entradas.map(e => e.val)) : 0;
  const menorEnt = entradas.length ? Math.min(...entradas.map(e => e.val)) : 0;
  const maiorSai = saidas.length   ? Math.max(...saidas.map(e => e.val))   : 0;

  // Categoria com maior gasto
  const catMap = {};
  saidas.forEach(s => { catMap[s.cat] = (catMap[s.cat] || 0) + s.val; });
  const catMaior = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

  document.getElementById('r-total-ent').textContent = brl(totalEnt);
  document.getElementById('r-qtd-ent').textContent   = entradas.length;
  document.getElementById('r-maior-ent').textContent = brl(maiorEnt);
  document.getElementById('r-menor-ent').textContent = brl(menorEnt);
  document.getElementById('r-total-sai').textContent = brl(totalSai);
  document.getElementById('r-qtd-sai').textContent   = saidas.length;
  document.getElementById('r-maior-sai').textContent = brl(maiorSai);
  document.getElementById('r-cat-maior').textContent = catMaior ? catMaior[0] : '—';

  const crTotal = data.receber.reduce((s, r) => s + r.val, 0);
  const crRec   = data.receber.filter(r => r.status === 'Recebido').reduce((s, r) => s + r.val, 0);
  const crPend  = data.receber.filter(r => r.status === 'Aguardando').reduce((s, r) => s + r.val, 0);
  document.getElementById('r-cr-total').textContent = brl(crTotal);
  document.getElementById('r-cr-rec').textContent   = brl(crRec);
  document.getElementById('r-cr-pend').textContent  = brl(crPend);

  const cpTotal = data.pagar.reduce((s, p) => s + p.val, 0);
  const cpPago  = data.pagar.filter(p => p.status === 'Pago').reduce((s, p) => s + p.val, 0);
  const cpPend  = data.pagar.filter(p => p.status === 'Pendente').reduce((s, p) => s + p.val, 0);
  const cpVenc  = data.pagar.filter(p => p.status === 'Vencido').reduce((s, p) => s + p.val, 0);
  document.getElementById('r-cp-total').textContent = brl(cpTotal);
  document.getElementById('r-cp-pago').textContent  = brl(cpPago);
  document.getElementById('r-cp-pend').textContent  = brl(cpPend);
  document.getElementById('r-cp-venc').textContent  = brl(cpVenc);

  const saldoEl = document.getElementById('r-geral-saldo');
  document.getElementById('r-geral-ent').textContent = brl(totalEnt);
  document.getElementById('r-geral-sai').textContent = brl(totalSai);
  saldoEl.textContent = brl(saldo);
  saldoEl.className   = saldo >= 0 ? 'amount-green' : 'amount-red';

  const pct = totalEnt > 0 ? Math.round((totalSai / totalEnt) * 100) : 0;
  document.getElementById('r-geral-pct').textContent = pct + '%';

  // Gráfico por categoria de entradas
  const catEnt = {};
  entradas.forEach(e => { catEnt[e.cat] = (catEnt[e.cat] || 0) + e.val; });

  if (chartCat) chartCat.destroy();
  chartCat = new Chart(document.getElementById('chart-cat'), {
    type: 'bar',
    data: {
      labels: Object.keys(catEnt),
      datasets: [{
        label: 'Entradas por Categoria',
        data: Object.values(catEnt),
        backgroundColor: 'rgba(0,200,150,.7)',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#8A8FA8' } } },
      scales: {
        x: { ticks: { color: '#8A8FA8' }, grid: { display: false } },
        y: { ticks: { color: '#8A8FA8', callback: v => 'R$' + v.toLocaleString('pt-BR') }, grid: { color: 'rgba(255,255,255,.04)' } }
      }
    }
  });
}
