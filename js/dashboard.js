// ── DASHBOARD.JS — Dashboard e Gráficos ──────────────────────────────
let chartEvol, chartPizza;

function renderDashboard() {
  document.getElementById('dash-date').textContent = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
  });

  const vendasHoje = data.entradas.filter(e => isToday(e.data)).reduce((s, e) => s + e.val, 0);
  const entMes     = data.entradas.filter(e => isThisMonth(e.data)).reduce((s, e) => s + e.val, 0);
  const saiMes     = data.saidas.filter(e => isThisMonth(e.data)).reduce((s, e) => s + e.val, 0);
  const lucro      = entMes - saiMes;
  const totalReceber = data.receber.filter(r => r.status === 'Aguardando').reduce((s, r) => s + r.val, 0);
  const totalPagar   = data.pagar.filter(p => p.status !== 'Pago').reduce((s, p) => s + p.val, 0);
  const qtdPagar     = data.pagar.filter(p => p.status !== 'Pago').length;
  const qtdReceber   = data.receber.filter(r => r.status === 'Aguardando').length;
  const pct          = entMes > 0 ? Math.min(Math.round((saiMes / entMes) * 100), 100) : 0;

  document.getElementById('d-vendas').textContent = brl(vendasHoje);
  document.getElementById('d-mes').textContent    = brl(entMes);
  document.getElementById('d-desp').textContent   = brl(saiMes);

  const lucroEl = document.getElementById('d-lucro');
  lucroEl.textContent = brl(lucro);
  lucroEl.className   = 'card-value ' + (lucro >= 0 ? 'green' : 'red');

  document.getElementById('d-receber').textContent     = brl(totalReceber);
  document.getElementById('d-receber-sub').textContent = qtdReceber + ' lançamento(s) aguardando';
  document.getElementById('d-pagar').textContent       = brl(totalPagar);
  document.getElementById('d-pagar-sub').textContent   = qtdPagar + ' conta(s) pendente(s)';

  const progEl = document.getElementById('d-prog');
  progEl.style.width = pct + '%';
  progEl.className   = 'progress-fill ' + (pct < 60 ? 'green' : pct < 85 ? 'yellow' : 'red');
  document.getElementById('d-pct').textContent = pct + '%';

  let msg = '';
  if (pct >= 100)     msg = '⚠️ Atenção! Suas despesas superaram a receita do mês.';
  else if (pct >= 78) msg = 'Você já comprometeu ' + pct + '% da receita. Atenção com novos gastos.';
  else if (pct < 40)  msg = 'Parabéns! Você está economizando bem este mês.';
  else                msg = 'Controle saudável. Acompanhe as despesas semanalmente.';
  document.getElementById('d-msg').textContent = msg;

  // Próximas contas
  const prox = [...data.pagar]
    .filter(p => p.status !== 'Pago')
    .sort((a, b) => a.venc.localeCompare(b.venc))
    .slice(0, 5);

  const tbody = document.getElementById('dash-prox');
  tbody.innerHTML = prox.length
    ? prox.map(p => `
        <tr>
          <td>${p.conta}</td>
          <td>${p.cat}</td>
          <td>${fmtDate(p.venc)}</td>
          <td class="amount-red">${brl(p.val)}</td>
          <td>${badgeStatus(p.status)}</td>
        </tr>`).join('')
    : '<tr><td colspan="5" style="color:var(--text2);padding:20px">Nenhuma conta pendente.</td></tr>';

  renderCharts(entMes, saiMes);
}

function renderCharts(entMes, saiMes) {
  // Evolução 7 dias
  const labels = [], entArr = [], saiArr = [];
  for (let i = 6; i >= 0; i--) {
    const d = prevDay(today(), i);
    labels.push(fmtDate(d).slice(0, 5));
    entArr.push(data.entradas.filter(e => e.data === d).reduce((s, e) => s + e.val, 0));
    saiArr.push(data.saidas.filter(e => e.data === d).reduce((s, e) => s + e.val, 0));
  }

  if (chartEvol) chartEvol.destroy();
  chartEvol = new Chart(document.getElementById('chart-evolucao'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Entradas', data: entArr, backgroundColor: 'rgba(0,200,150,.7)', borderRadius: 4 },
        { label: 'Saídas',   data: saiArr, backgroundColor: 'rgba(211,47,47,.6)', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#8A8FA8', font: { size: 11 } } } },
      scales: {
        x: { ticks: { color: '#8A8FA8' }, grid: { color: 'rgba(255,255,255,.04)' } },
        y: { ticks: { color: '#8A8FA8', callback: v => 'R$' + v.toLocaleString('pt-BR') }, grid: { color: 'rgba(255,255,255,.04)' } }
      }
    }
  });

  if (chartPizza) chartPizza.destroy();
  chartPizza = new Chart(document.getElementById('chart-pizza'), {
    type: 'doughnut',
    data: {
      labels: ['Entradas', 'Saídas'],
      datasets: [{ data: [entMes, saiMes], backgroundColor: ['rgba(0,200,150,.8)', 'rgba(211,47,47,.8)'], borderWidth: 0, hoverOffset: 4 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#8A8FA8' } } } }
  });
}
