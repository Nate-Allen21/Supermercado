// ── ENTRADAS.JS — Registro de entradas financeiras ───────────────────

function renderEntradas() {
  const catF = document.getElementById('f-ent-cat')?.value || '';
  const mesF = document.getElementById('f-ent-mes')?.value || '';

  // Popular filtro de meses
  const meses = [...new Set(data.entradas.map(e => e.data.slice(0, 7)))].sort().reverse();
  const selMes = document.getElementById('f-ent-mes');
  selMes.innerHTML = '<option value="">Todos os meses</option>' +
    meses.map(m => `<option ${m === mesF ? 'selected' : ''} value="${m}">${m}</option>`).join('');

  let rows = data.entradas;
  if (catF) rows = rows.filter(r => r.cat === catF);
  if (mesF) rows = rows.filter(r => r.data.startsWith(mesF));
  rows = [...rows].sort((a, b) => b.data.localeCompare(a.data));

  document.getElementById('tb-entradas').innerHTML = rows.length
    ? rows.map(r => `
        <tr>
          <td>${r.desc}</td>
          <td>${r.cat}</td>
          <td>${fmtDate(r.data)}</td>
          <td class="amount-green">${brl(r.val)}</td>
          <td>
            <button class="action-btn del" onclick="del('entradas','${r.id}')">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>`).join('')
    : '<tr><td colspan="5" style="color:var(--text2);padding:20px">Nenhum registro.</td></tr>';
}
