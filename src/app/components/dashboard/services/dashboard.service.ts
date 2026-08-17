import { Injectable, signal, WritableSignal } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { YearlySummary } from '../../../../shared/interfaces/expense.interface';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private balanceSignal: WritableSignal<YearlySummary | null> = signal(null);
  private loadingSignal = signal(false);
  private errorSignal = signal<string | null>(null);

  balance = this.balanceSignal.asReadonly();
  loading = this.loadingSignal.asReadonly();
  error = this.errorSignal.asReadonly();

  getBalance() {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    of({
      year: 2026,
      currentMonth: 8,
      months: [
        {
          month: 1,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 2,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 3,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 4,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 5,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 6,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 7,
          income: { total: 0 },
          expense: { total: 0 },
          balance: { current: 0, previous: 0 },
        },
        {
          month: 8,
          income: { total: 10500 },
          expense: { total: 1600 },
          balance: { current: 8900, previous: 0 },
        },
        {
          month: 9,
          income: { total: 10500 },
          expense: { total: 1600 },
          balance: { current: 17800, previous: 8900 },
        },
      ],
    })
      .pipe(delay(3000))
      .subscribe({
        next: (data) => {
          this.balanceSignal.set(data);
          this.loadingSignal.set(false);
        },
        error: () => {
          this.errorSignal.set('Erro ao carregar dados.');
          this.loadingSignal.set(false);
        },
      });
  }
}
