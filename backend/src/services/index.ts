import { transactionService } from './transactionService';
import { userService } from './userService';

// Re-export con los nombres que el resto del código espera
export const TransactionService = transactionService;
export const UserService = userService;

export default {
  TransactionService,
  UserService
};