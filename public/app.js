const form = document.getElementById('expense-form');
const dateInput = document.getElementById('data');
const message = document.getElementById('message');
const total = document.getElementById('total');
const expensesList = document.getElementById('expenses-list');

const moneyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function showMessage(text, type = 'success') {
  message.textContent = text;
  message.className = `message ${type}`;
}

async function loadExpenses() {
  const [expensesResponse, totalResponse] = await Promise.all([
    fetch('/api/despesas'),
    fetch('/api/despesas/total')
  ]);

  const expenses = await expensesResponse.json();
  const totalData = await totalResponse.json();

  total.textContent = moneyFormatter.format(totalData.total);
  expensesList.innerHTML = '';

  for (const expense of expenses) {
    const item = document.createElement('li');
    const expenseDate = new Date(expense.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
    item.innerHTML = `
      <span><strong>${expense.nome}</strong><br>${expense.categoria} • ${expenseDate}</span>
      <strong>${moneyFormatter.format(expense.valor)}</strong>
    `;
    expensesList.appendChild(item);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const expense = Object.fromEntries(formData.entries());

  const response = await fetch('/api/despesas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense)
  });

  const result = await response.json();

  if (!response.ok) {
    showMessage(result.error || 'Erro ao salvar despesa.', 'error');
    return;
  }

  form.reset();
  dateInput.value = todayIsoDate();
  showMessage('Despesa salva com sucesso!');
  await loadExpenses();
});

dateInput.value = todayIsoDate();
loadExpenses().catch(() => showMessage('Não foi possível carregar as despesas.', 'error'));
