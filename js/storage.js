// ── STORAGE — Gerenciamento de dados no localStorage ─────────────────
const APP_KEY = 'vieira_fin_v1';

let data = JSON.parse(localStorage.getItem(APP_KEY) || 'null') || {
  entradas: [],
  saidas: [],
  receber: [],
  pagar: []
};

function save() {
  localStorage.setItem(APP_KEY, JSON.stringify(data));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ── Seed com dados de demonstração ───────────────────────────────────
if (!data.entradas.length) {
  const td = today();
  data.entradas = [
    { id: uid(), desc: 'Vendas do dia', cat: 'Vendas do Dia', data: td, val: 4850 },
    { id: uid(), desc: 'Recebimento PIX cliente', cat: 'PIX', data: td, val: 320 },
    { id: uid(), desc: 'Vendas cartão débito', cat: 'Cartão', data: td, val: 1200 },
    { id: uid(), desc: 'Venda dinheiro manhã', cat: 'Dinheiro', data: prevDay(td, 1), val: 980 },
  ];
  data.saidas = [
    { id: uid(), desc: 'Fornecedor Atacadão', cat: 'Fornecedor', data: td, val: 2100 },
    { id: uid(), desc: 'Conta de luz', cat: 'Conta Fixa', data: prevDay(td, 3), val: 480 },
    { id: uid(), desc: 'Salário funcionários', cat: 'Salários', data: prevDay(td, 5), val: 3200 },
  ];
  data.receber = [
    { id: uid(), desc: 'Cartão crédito — maq. Cielo', origem: 'Cartão Crédito', venc: nextDay(td, 2), val: 1850, status: 'Aguardando' },
    { id: uid(), desc: 'Cartão crédito — maq. Rede', origem: 'Cartão Crédito', venc: nextDay(td, 5), val: 920, status: 'Aguardando' },
    { id: uid(), desc: 'Carnê cliente João', origem: 'Carnê', venc: prevDay(td, 1), val: 250, status: 'Recebido' },
    { id: uid(), desc: 'PIX agendado fornecedor', origem: 'PIX', venc: nextDay(td, 1), val: 400, status: 'Aguardando' },
  ];
  data.pagar = [
    { id: uid(), conta: 'Aluguel do ponto', cat: 'Aluguel', venc: nextDay(td, 3), val: 3500, status: 'Pendente' },
    { id: uid(), conta: 'SEFAZ — ICMS', cat: 'Impostos', venc: nextDay(td, 7), val: 1200, status: 'Pendente' },
    { id: uid(), conta: 'Internet fibra', cat: 'Conta Fixa', venc: prevDay(td, 2), val: 189, status: 'Vencido' },
    { id: uid(), conta: 'Seguro patrimonial', cat: 'Conta Fixa', venc: prevDay(td, 10), val: 350, status: 'Pago' },
  ];
  save();
}
