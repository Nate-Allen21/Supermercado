// ── SAIDAS.JS — Registro de saídas financeiras ───────────────────────

function renderSaidas() {
  const catF = document.getElementById('f-sai-cat')?.value || '';

  let rows = data.saidas;
  if (catF) rows = rows.filter(r => r.cat === catF);
  rows = [...rows].sort((a, b) => b.data.localeCompare(a.data));

  document.getElementById('tb-saidas').innerHTML = rows.length
    ? rows.map(r => `
        <tr>
          <td>${r.desc}</td>
          <td>${r.cat}</td>
          <td>${fmtDate(r.data)}</td>
          <td class="amount-red">${brl(r.val)}</td>
          <td>
            <button class="action-btn del" onclick="del('saidas','${r.id}')">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>`).join('')
    : '<tr><td colspan="5" style="color:var(--text2);padding:20px">Nenhum registro.</td></tr>';
}
