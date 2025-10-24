import { query } from '../db';

export type TransactionDTO = {
  id: number;
  userId: number;
  amount: number;
  type: string;
  createdAt: string;
  description?: string;
};

export const transactionService = {
  async list(): Promise<TransactionDTO[]> {
    const res = await query(
      `SELECT id,
              user_id    AS "userId",
              amount,
              transaction_type AS "type",
              created_at AS "createdAt",
              NULL::text AS description
       FROM transactions
       ORDER BY created_at DESC`
    );
    return res.rows;
  },

  async create(payload: { userId: number; amount: number; type: string; description?: string }): Promise<TransactionDTO> {
    const res = await query(
      `INSERT INTO transactions (user_id, amount, transaction_type, created_at)
       VALUES ($1, $2, $3, NOW())
       RETURNING id, user_id AS "userId", amount, transaction_type AS "type", created_at AS "createdAt"`,
      [payload.userId, payload.amount, payload.type]
    );
    return res.rows[0];
  }
};

export default transactionService;