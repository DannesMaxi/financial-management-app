import { Request, Response } from 'express';
import { transactionService } from '../services/transactionService';
import { userService } from '../services/userService';

class IndexController {
  async getTransactions(req: Request, res: Response) {
    try {
      const items = await transactionService.list();
      return res.json(items);
    } catch (err: any) {
      console.error('getTransactions error:', err);
      return res.status(500).json({ error: 'Failed to fetch transactions', detail: err.message });
    }
  }

  async createTransaction(req: Request, res: Response) {
    try {
      const created = await transactionService.create(req.body);
      return res.status(201).json(created);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to create transaction' });
    }
  }

  async getAccounts(req: Request, res: Response) {
    try {
      const items = await userService.list();
      return res.json(items);
    } catch (err: any) {
      console.error('getAccounts error:', err);
      return res.status(500).json({ error: 'Failed to fetch accounts', detail: err.message });
    }
  }

  async createAccount(req: Request, res: Response) {
    try {
      const created = await userService.create(req.body);
      return res.status(201).json(created);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to create account' });
    }
  }
}

export default IndexController;