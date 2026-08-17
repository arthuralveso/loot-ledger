import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ECategory } from '../../../shared/enums/category.enum';
import { ExpenseItemComponent } from './components/expense-item/expense-item.component';
import { DashboardService } from './services/dashboard.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import {
  MonthNavigatorComponent,
  MonthYear,
} from './components/month-navigator/month-navigator.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [ExpenseItemComponent, SpinnerComponent, MonthNavigatorComponent],
})
export class DashboardComponent implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  balance = this.dashboardService.balance;
  loading = this.dashboardService.loading;
  error = this.dashboardService.error;

  category = ECategory;

  selectedMonth = signal(new Date().getMonth() + 1);
  selectedYear = signal<number | null>(null);

  currentMonthBalance = computed(() => {
    const selectedMonth = this.selectedMonth();
    return this.balance()?.months.find((month) => month.month === selectedMonth);
  });

  ngOnInit() {
    this.dashboardService.getBalance();
  }

  onMonthChange({ month, year }: MonthYear) {
    this.selectedMonth.set(month);
    this.selectedYear.set(year);
  }
}
