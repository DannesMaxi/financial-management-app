import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL || 'postgres://fin_user:fin_pass@db:5432/financial_management';

const pool = new Pool({ connectionString });

export async function waitForDB(retries = 10, delayMs = 2000): Promise<void> {
  for (let i = 0; i < retries; i++) {
    try {
      await pool.query('SELECT 1');
      console.log('Connected to Postgres');
      return;
    } catch (err) {
      console.log(`Postgres not ready (${i + 1}/${retries}), retrying in ${delayMs}ms...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw new Error('Could not connect to Postgres after retries');
}

export const query = (text: string, params?: any[]) => pool.query(text, params);

export default pool;