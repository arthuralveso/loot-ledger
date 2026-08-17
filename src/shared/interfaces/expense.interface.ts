import { ECategory } from '../enums/category.enum';

export interface Expense {
  category: ECategory;
  amount: number;
}

export interface MonthlyIncome {
  total: number;
}

export interface MonthlyExpense {
  total: number;
}

export interface MonthlyBalance {
  current: number;
  previous: number;
}

export interface MonthSummary {
  month: number;
  income: MonthlyIncome;
  expense: MonthlyExpense;
  balance: MonthlyBalance;
}

export interface YearlySummary {
  year: number;
  currentMonth: number;
  months: MonthSummary[];
}
