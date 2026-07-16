import 'dotenv/config';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('Defina DATABASE_URL no arquivo .env antes de iniciar o servidor.');
}

export const pool = new Pool({ connectionString });

export async function setupDatabase(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS expenses (
      id SERIAL PRIMARY KEY,
      nome VARCHAR(120) NOT NULL,
      valor NUMERIC(12, 2) NOT NULL CHECK (valor > 0),
      data DATE NOT NULL DEFAULT CURRENT_DATE,
      forma_pagamento VARCHAR(80),
      categoria VARCHAR(40) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}
