# FINANCE - despesas simples

Sistema simples feito com Node.js, TypeScript, PostgreSQL e HTML para cadastrar despesas e exibir a soma dos gastos.

## O que o sistema faz

- Salva despesas com nome, valor, data, forma de pagamento opcional e categoria.
- Usa a data de hoje quando o usuário não informa a data.
- Lista as despesas cadastradas.
- Mostra a soma total dos gastos salvos no banco.

## Requisitos

- Node.js 20 ou superior.
- PostgreSQL instalado e rodando.

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie um banco no PostgreSQL:

```bash
createdb finance
```

3. Copie o arquivo de exemplo de ambiente:

```bash
cp .env.example .env
```

4. Ajuste a variável `DATABASE_URL` no arquivo `.env`, se seu usuário ou senha do PostgreSQL forem diferentes:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/finance
```

5. Inicie em modo desenvolvimento:

```bash
npm run dev
```

6. Abra no navegador:

```text
http://localhost:3000
```

A tabela `expenses` é criada automaticamente ao iniciar o servidor. Se preferir criar manualmente, use o arquivo `db/schema.sql`.

## Rotas da API

- `GET /api/despesas`: lista despesas.
- `GET /api/despesas/total`: retorna a soma dos gastos.
- `POST /api/despesas`: cadastra uma despesa.

Exemplo de corpo para `POST /api/despesas`:

```json
{
  "nome": "Almoço",
  "valor": 35.5,
  "data": "2026-07-16",
  "forma_pagamento": "Pix",
  "categoria": "alimentacao"
}
```

## Próximo passo: filtros

Para avançar para filtros, o caminho mais simples é adicionar query params na rota `GET /api/despesas`, por exemplo:

- `GET /api/despesas?categoria=alimentacao`
- `GET /api/despesas?data_inicio=2026-07-01&data_fim=2026-07-31`

Depois, o HTML pode ganhar campos de filtro e chamar a API com esses parâmetros.
