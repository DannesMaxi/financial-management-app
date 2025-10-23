export interface Transaction {
    id: string;
    userId: string;
    amount: number;
    date: Date;
    description: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
}

export interface Account {
    id: string;
    userId: string;
    balance: number;
    createdAt: Date;
}

export interface Report {
    id: string;
    userId: string;
    startDate: Date;
    endDate: Date;
    totalIncome: number;
    totalExpenses: number;
    netSavings: number;
}