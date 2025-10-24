import { query } from '../db';

export type UserDTO = {
  id: number;
  username: string;
  email: string;
  createdAt: string;
};

export const userService = {
  async list(): Promise<UserDTO[]> {
    const res = await query(
      `SELECT id, username, email, created_at AS "createdAt"
       FROM users
       ORDER BY created_at DESC`
    );
    return res.rows;
  },

  async create(payload: { username: string; email: string; password?: string }): Promise<UserDTO> {
    const res = await query(
      `INSERT INTO users (username, password, email, created_at)
       VALUES ($1, COALESCE($2, ''), $3, NOW())
       RETURNING id, username, email, created_at AS "createdAt"`,
      [payload.username, payload.password ?? '', payload.email]
    );
    return res.rows[0];
  }
};

export default userService;