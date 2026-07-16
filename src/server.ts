import express, { Request, Response } from 'express';
import path from 'path';
import { pool, setupDatabase } from './db';

const app = express();
const port = Number(process.env.PORT ?? 3000);
const publicPath = path.join(__dirname, '..', 'public');

const categorias = new Set([
  'alimentacao',
  'transporte',
  'moradia',
  'saude',
  'educacao',
  'lazer',
  'outros'
]);

type ExpenseInput = {
  nome?: string;
  valor?: number | string;
  data?: string;
  forma_pagamento?: string;
  categoria?: string;
};

app.use(express.json());
app.use(express.static(publicPath));

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function validateExpense(body: ExpenseInput): { error?: string; data?: Required<ExpenseInput> } {
  const nome = String(body.nome ?? '').trim();
  const valor = Number(body.valor);
  const data = String(body.data || todayIsoDate());
  const forma_pagamento = String(body.forma_pagamento ?? '').trim();
  const categoria = String(body.categoria ?? '').trim();

  if (!nome) return { error: 'Informe o nome da despesa.' };
  if (!Number.isFinite(valor) || valor <= 0) return { error: 'Informe um valor maior que zero.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return { error: 'Informe a data no formato AAAA-MM-DD.' };
  if (!categorias.has(categoria)) return { error: 'Escolha uma categoria válida.' };

  return { data: { nome, valor, data, forma_pagamento, categoria } };
}

app.get('/api/despesas', async (_request: Request, response: Response) => {
  const { rows } = await pool.query(`
    SELECT id, nome, valor::float, data, forma_pagamento, categoria
    FROM expenses
    ORDER BY data DESC, id DESC;
  `);

  response.json(rows);
});

app.get('/api/despesas/total', async (_request: Request, response: Response) => {
  const { rows } = await pool.query('SELECT COALESCE(SUM(valor), 0)::float AS total FROM expenses;');
  response.json({ total: rows[0].total });
});

app.post('/api/despesas', async (request: Request, response: Response) => {
  const validation = validateExpense(request.body);

  if (validation.error || !validation.data) {
    response.status(400).json({ error: validation.error });
    return;
  }

  const { nome, valor, data, forma_pagamento, categoria } = validation.data;
  const { rows } = await pool.query(
    `INSERT INTO expenses (nome, valor, data, forma_pagamento, categoria)
     VALUES ($1, $2, $3, NULLIF($4, ''), $5)
     RETURNING id, nome, valor::float, data, forma_pagamento, categoria;`,
    [nome, valor, data, forma_pagamento, categoria]
  );

  response.status(201).json(rows[0]);
});

app.use((_request: Request, response: Response) => {
  response.sendFile(path.join(publicPath, 'index.html'));
});

setupDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Servidor rodando em http://localhost:${port}`);
    });
  })
  .catch((error: unknown) => {
    console.error('Erro ao iniciar o banco de dados:', error);
    process.exit(1);
  });
