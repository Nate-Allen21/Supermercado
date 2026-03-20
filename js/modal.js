// ── MODAL.JS — Modais de cadastro ────────────────────────────────────
let modalType = '';

function openModal(type) {
  modalType = type;
  const titles = {
    entrada: 'Nova Entrada',
    saida: 'Nova Saída',
    receber: 'Novo Lançamento a Receber',
    pagar: 'Nova Conta a Pagar'
  };
  document.getElementById('modal-title').textContent = titles[type];
  document.getElementById('modal-body').innerHTML = buildForm(type);
  document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

function closeModalOut(e) {
  if (e.target === document.getElementById('modal')) closeModal();
}

function buildForm(type) {
  const td = today();

  if (type === 'entrada') return `
    <div class="field">
      <label>Descrição</label>
      <input id="f-desc" placeholder="Ex: Vendas do dia...">
    </div>
    <div class="form-row">
      <div class="field">
        <label>Categoria</label>
        <select id="f-cat">
          <option>Vendas do Dia</option>
          <option>PIX</option>
          <option>Cartão</option>
          <option>Dinheiro</option>
          <option>Outros</option>
        </select>
      </div>
      <div class="field">
        <label>Data</label>
        <input id="f-data" type="date" value="${td}">
      </div>
    </div>
    <div class="field">
      <label>Valor (R$)</label>
      <input id="f-val" type="number" min="0.01" step="0.01" placeholder="0,00">
    </div>
    <div class="modal-btns">
      <button class="btn-cancel" onclick="closeModal()">Cancelar</button>
      <button class="btn-save" onclick="saveForm()"><i class="bi bi-check-lg"></i> Salvar</button>
    </div>`;

  if (type === 'saida') return `
    <div class="field">
      <label>Descrição</label>
      <input id="f-desc" placeholder="Ex: Fornecedor Atacadão...">
    </div>
    <div class="form-row">
      <div class="field">
        <label>Categoria</label>
        <select id="f-cat">
          <option>Fornecedor</option>
          <option>Conta Fixa</option>
          <option>Operacional</option>
          <option>Salários</option>
          <option>Outros</option>
        </select>
      </div>
      <div class="field">
        <label>Data</label>
        <input id="f-data" type="date" value="${td}">
      </div>
    </div>
    <div class="field">
      <label>Valor (R$)</label>
      <input id="f-val" type="number" min="0.01" step="0.01" placeholder="0,00">
    </div>
    <div class="modal-btns">
      <button class="btn-cancel" onclick="closeModal()">Cancelar</button>
      <button class="btn-save" onclick="saveForm()"><i class="bi bi-check-lg"></i> Salvar</button>
    </div>`;

  if (type === 'receber') return `
    <div class="field">
      <label>Descrição</label>
      <input id="f-desc" placeholder="Ex: Cartão crédito Cielo...">
    </div>
    <div class="form-row">
      <div class="field">
        <label>Origem</label>
        <select id="f-orig">
          <option>Cartão Crédito</option>
          <option>Cartão Débito</option>
          <option>PIX</option>
          <option>Carnê</option>
          <option>Boleto</option>
          <option>Outros</option>
        </select>
      </div>
      <div class="field">
        <label>Vencimento / Previsão</label>
        <input id="f-venc" type="date" value="${td}">
      </div>
    </div>
    <div class="field">
      <label>Valor (R$)</label>
      <input id="f-val" type="number" min="0.01" step="0.01" placeholder="0,00">
    </div>
    <div class="modal-btns">
      <button class="btn-cancel" onclick="closeModal()">Cancelar</button>
      <button class="btn-save" onclick="saveForm()"><i class="bi bi-check-lg"></i> Salvar</button>
    </div>`;

  if (type === 'pagar') return `
    <div class="field">
      <label>Nome da Conta</label>
      <input id="f-conta" placeholder="Ex: Conta de energia...">
    </div>
    <div class="form-row">
      <div class="field">
        <label>Categoria</label>
        <select id="f-cat">
          <option>Aluguel</option>
          <option>Energia</option>
          <option>Água</option>
          <option>Internet</option>
          <option>Impostos</option>
          <option>Fornecedor</option>
          <option>Conta Fixa</option>
          <option>Salários</option>
          <option>Outros</option>
        </select>
      </div>
      <div class="field">
        <label>Vencimento</label>
        <input id="f-venc" type="date" value="${td}">
      </div>
    </div>
    <div class="field">
      <label>Valor (R$)</label>
      <input id="f-val" type="number" min="0.01" step="0.01" placeholder="0,00">
    </div>
    <div class="modal-btns">
      <button class="btn-cancel" onclick="closeModal()">Cancelar</button>
      <button class="btn-save" onclick="saveForm()"><i class="bi bi-check-lg"></i> Salvar</button>
    </div>`;
}

function saveForm() {
  const v = parseFloat(document.getElementById('f-val')?.value || 0);
  if (!v || v <= 0) { toast('Valor inválido!', 'err'); return; }

  if (modalType === 'entrada') {
    const desc = document.getElementById('f-desc').value.trim();
    if (!desc) { toast('Informe a descrição!', 'err'); return; }
    data.entradas.push({
      id: uid(), desc,
      cat:  document.getElementById('f-cat').value,
      data: document.getElementById('f-data').value,
      val: v
    });
  } else if (modalType === 'saida') {
    const desc = document.getElementById('f-desc').value.trim();
    if (!desc) { toast('Informe a descrição!', 'err'); return; }
    data.saidas.push({
      id: uid(), desc,
      cat:  document.getElementById('f-cat').value,
      data: document.getElementById('f-data').value,
      val: v
    });
  } else if (modalType === 'receber') {
    const desc = document.getElementById('f-desc').value.trim();
    if (!desc) { toast('Informe a descrição!', 'err'); return; }
    data.receber.push({
      id: uid(), desc,
      origem: document.getElementById('f-orig').value,
      venc:   document.getElementById('f-venc').value,
      val: v,
      status: 'Aguardando'
    });
  } else if (modalType === 'pagar') {
    const conta = document.getElementById('f-conta').value.trim();
    if (!conta) { toast('Informe o nome da conta!', 'err'); return; }
    const venc   = document.getElementById('f-venc').value;
    const status = venc < today() ? 'Vencido' : 'Pendente';
    data.pagar.push({
      id: uid(), conta,
      cat: document.getElementById('f-cat').value,
      venc, val: v, status
    });
  }

  save();
  closeModal();
  toast('Registro salvo com sucesso!', 'ok');

  const secMap = { entrada: 'entradas', saida: 'saidas', receber: 'receber', pagar: 'pagar' };
  const sec = secMap[modalType];
  if (sec === 'entradas')     renderEntradas();
  else if (sec === 'saidas')  renderSaidas();
  else if (sec === 'receber') renderReceber();
  else if (sec === 'pagar')   renderPagar();
}
