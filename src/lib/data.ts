
import { Icons } from "@/components/icons";

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  status: 'Completed' | 'Pending' | 'Failed';
  notes?: string;
};

export const transactions: Transaction[] = [
    { id: 'TXN001', date: '2024-07-28', description: 'Monthly Rent', amount: -1200.00, category: 'Housing', status: 'Completed' },
    { id: 'TXN002', date: '2024-07-27', description: 'Groceries from Walmart', amount: -150.75, category: 'Food', status: 'Completed', notes: 'Weekly grocery shopping' },
    { id: 'TXN003', date: '2024-07-26', description: 'Salary Deposit', amount: 2500.00, category: 'Income', status: 'Completed' },
    { id: 'TXN004', date: '2024-07-26', description: 'Dinner at Italian Place', amount: -65.50, category: 'Food', status: 'Completed' },
    { id: 'TXN005', date: '2024-07-25', description: 'Gasoline for Car', amount: -55.20, category: 'Transport', status: 'Completed' },
    { id: 'TXN006', date: '2024-07-24', description: 'Movie Tickets', amount: -30.00, category: 'Entertainment', status: 'Pending', notes: 'Tickets for Oppenheimer' },
    { id: 'TXN007', date: '2024-07-23', description: 'New T-shirt from H&M', amount: -25.00, category: 'Shopping', status: 'Completed' },
    { id: 'TXN008', date: '2024-07-22', description: 'Electricity Bill', amount: -85.00, category: 'Housing', status: 'Completed' },
    { id: 'TXN009', date: '2024-07-21', description: 'Pharmacy', amount: -20.00, category: 'Health', status: 'Completed' },
    { id: 'TXN010', date: '2024-07-20', description: 'Freelance Project Payment', amount: 500.00, category: 'Income', status: 'Completed' },
];

export type Budget = {
    id: string;
    name: string;
    limit: number;
    spent: number;
    icon: keyof typeof Icons;
};

export const budgets: Budget[] = [
    { id: 'BUD001', name: 'Food', limit: 600, spent: 430.25, icon: 'food' },
    { id: 'BUD002', name: 'Shopping', limit: 250, spent: 175.50, icon: 'shopping' },
    { id: 'BUD003', name: 'Transport', limit: 150, spent: 95.80, icon: 'transport' },
    { id: 'BUD004', name: 'Entertainment', limit: 100, spent: 110.00, icon: 'entertainment' },
    { id: 'BUD005', name: 'Housing', limit: 1350, spent: 1285.00, icon: 'home' },
    { id: 'BUD006', name: 'Health', limit: 120, spent: 45.00, icon: 'health' },
    { id: 'BUD007', name: 'Fuel', limit: 100, spent: 55.20, icon: 'fuel' },
];

export const expenseCategories = [
    { value: 'food', label: 'Food', icon: Icons.food },
    { value: 'shopping', label: 'Shopping', icon: Icons.shopping },
    { value: 'housing', label: 'Housing', icon: Icons.home },
    { value: 'transport', label: 'Transport', icon: Icons.transport },
    { value: 'health', label: 'Health', icon: Icons.health },
    { value: 'entertainment', label: 'Entertainment', icon: Icons.entertainment },
    { value: 'travel', label: 'Travel', icon: Icons.travel },
    { value: 'fuel', label: 'Fuel', icon: Icons.fuel },
    { value: 'income', label: 'Income', icon: Icons.areaChart }
];

export const monthlyChartData = [
  { category: 'Food', expenses: 430 },
  { category: 'Shopping', expenses: 175 },
  { category: 'Transport', expenses: 95 },
  { category: 'Entertainment', expenses: 110 },
  { category: 'Housing', expenses: 1285 },
  { category: 'Health', expenses: 45 },
  { category: 'Fuel', expenses: 55 },
];

export const transactionHistoryForAI = `
- 2024-07-28, Monthly Rent, -1200.00, Housing
- 2024-07-27, Groceries from Walmart, -150.75, Food
- 2024-07-26, Salary Deposit, 2500.00, Income
- 2024-07-26, Dinner at Italian Place, -65.50, Food
- 2024-07-25, Gasoline for Car, -55.20, Transport
- 2024-07-24, Movie Tickets, -30.00, Entertainment
- 2024-07-23, New T-shirt from H&M, -25.00, Shopping
- 2024-07-22, Electricity Bill, -85.00, Housing
- 2024-07-21, Pharmacy, -20.00, Health
- 2024-07-20, Freelance Project Payment, 500.00, Income
- 2024-07-18, Coffee, -5.50, Food
- 2024-07-15, Internet Bill, -60.00, Housing
- 2024-07-12, Lunch with colleagues, -22.00, Food
- 2024-07-10, Amazon purchase, -45.99, Shopping
- 2024-07-05, Public transport pass, -75.00, Transport
`;

export const budgetGoalsForAI = `
- Food: $600/month
- Shopping: $250/month
- Transport: $150/month
- Entertainment: $100/month
- Housing: $1350/month
- Health: $120/month
- Fuel: $100/month
`;
