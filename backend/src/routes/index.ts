import { Express, Request, Response } from 'express';
import IndexController from '../controllers';

const controller = new IndexController();

export function setRoutes(app: Express) {
  // Ruta raíz de la API (documentación mínima)
  app.get('/api', (req: Request, res: Response) => {
    return res.json({
      status: 'ok',
      message: 'Financial Management API',
      endpoints: [
        '/api (this)',
        '/health',
        '/transactions [GET|POST]',
        '/accounts [GET|POST]'
      ]
    });
  });

  // Ruta de healthcheck usada por Docker (si no existe)
  app.get('/health', (req: Request, res: Response) => {
    return res.status(200).json({ status: 'healthy' });
  });

  // Endpoints existentes
  app.get('/transactions', async (req: Request, res: Response) => {
    return controller.getTransactions?.(req, res);
  });

  app.post('/transactions', async (req: Request, res: Response) => {
    return controller.createTransaction?.(req, res);
  });

  app.get('/accounts', async (req: Request, res: Response) => {
    return controller.getAccounts?.(req, res);
  });

  app.post('/accounts', async (req: Request, res: Response) => {
    return controller.createAccount?.(req, res);
  });
}

export default setRoutes;