// ── CONTAS.JS — Contas a Receber e Contas a Pagar ────────────────────

// ── A RECEBER ────────────────────────────────────────────────────────
function renderReceber() {
  const statusF = document.getElementById('f-cr-status')?.value || '';

  let rows = data.receber;
  if (statusF) rows = rows.filter(r => r.status === statusF);
  rows = [...rows].sort((a, b) => a.venc.localeCompare(b.venc));

  const total  = data.receber.reduce((s, r) => s + r.val, 0);
  const receb  = data.receber.filter(r => r.status === 'Recebido').reduce((s, r) => s + r.val, 0);
  const pend   = data.receber.filter(r => r.status === 'Aguardando').reduce((s, r) => s + r.val, 0);

  document.getElementById('cr-total').textContent    = brl(total);
  document.getElementById('cr-recebido').textContent = brl(receb);
  document.getElementById('cr-pendente').textContent = brl(pend);

  document.getElementById('tb-receber').innerHTML = rows.length
    ? rows.map(r => `
        <tr>
          <td>${r.desc}</td>
          <td>${r.origem}</td>
          <td>${fmtDate(r.venc)}</td>
          <td class="${r.status === 'Recebido' ? 'amount-green' : 'amount-yellow'}">${brl(r.val)}</td>
          <td>${badgeCR(r.status)}</td>
          <td>
            ${r.status === 'Aguardando'
              ? `<button class="action-btn" title="Marcar recebido" onclick="markReceber('${r.id}')">
                   <i class="bi bi-check-circle"></i>
                 </button>`
              : ''}
            <button class="action-btn del" onclick="del('receber','${r.id}')">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>`).join('')
    : '<tr><td colspan="6" style="color:var(--text2);padding:20px">Nenhum lançamento.</td></tr>';
}

function markReceber(id) {
  const r = data.receber.find(r => r.id === id);
  if (r) { r.status = 'Recebido'; save(); renderReceber(); toast('Marcado como recebido!', 'ok'); }
}

// ── A PAGAR ──────────────────────────────────────────────────────────
function renderPagar() {
  // Auto-vencimento: atualiza contas Pendentes com data passada para Vencido
  data.pagar.forEach(p => {
    if (p.status === 'Pendente' && p.venc < today()) p.status = 'Vencido';
  });
  save();

  const statusF = document.getElementById('f-cp-status')?.value || '';
  let rows = data.pagar;
  if (statusF) rows = rows.filter(r => r.status === statusF);
  rows = [...rows].sort((a, b) => a.venc.localeCompare(b.venc));

  const total = data.pagar.reduce((s, p) => s + p.val, 0);
  const pago  = data.pagar.filter(p => p.status === 'Pago').reduce((s, p) => s + p.val, 0);
  const pend  = data.pagar.filter(p => p.status !== 'Pago').reduce((s, p) => s + p.val, 0);

  document.getElementById('cp-total').textContent   = brl(total);
  document.getElementById('cp-pago').textContent    = brl(pago);
  document.getElementById('cp-pendente').textContent = brl(pend);

  document.getElementById('tb-pagar').innerHTML = rows.length
    ? rows.map(p => `
        <tr>
          <td>${p.conta}</td>
          <td>${p.cat}</td>
          <td>${fmtDate(p.venc)}</td>
          <td class="amount-red">${brl(p.val)}</td>
          <td>${badgeStatus(p.status)}</td>
          <td>
            ${p.status !== 'Pago'
              ? `<button class="action-btn" title="Marcar pago" onclick="markPago('${p.id}')">
                   <i class="bi bi-check-circle"></i>
                 </button>`
              : ''}
            <button class="action-btn del" onclick="del('pagar','${p.id}')">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>`).join('')
    : '<tr><td colspan="6" style="color:var(--text2);padding:20px">Nenhum lançamento.</td></tr>';
}

function markPago(id) {
  const p = data.pagar.find(p => p.id === id);
  if (p) { p.status = 'Pago'; save(); renderPagar(); toast('Conta marcada como paga!', 'ok'); }
}

// ── DELETE (compartilhado) ────────────────────────────────────────────
function del(col, id) {
  if (!confirm('Deseja excluir este registro?')) return;
  data[col] = data[col].filter(r => r.id !== id);
  save();
  if (col === 'entradas')  renderEntradas();
  else if (col === 'saidas')   renderSaidas();
  else if (col === 'receber')  renderReceber();
  else if (col === 'pagar')    renderPagar();
  toast('Registro removido.', 'ok');
}
