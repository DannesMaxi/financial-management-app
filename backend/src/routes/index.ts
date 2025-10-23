import { Router } from 'express';
import IndexController from '../controllers/index';

const router = Router();
const indexController = new IndexController();

export const setRoutes = (app) => {
    app.use('/api', router);
    
    router.get('/transactions', indexController.getTransactions);
    router.post('/transactions', indexController.createTransaction);
    router.get('/accounts', indexController.getAccounts);
    router.post('/accounts', indexController.createAccount);
};