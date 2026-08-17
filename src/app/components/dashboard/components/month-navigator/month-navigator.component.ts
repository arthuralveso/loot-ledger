import { Component, input, output, computed } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroChevronLeft, heroChevronRight } from '@ng-icons/heroicons/outline';

export interface MonthYear {
  month: number;
  year: number;
}

@Component({
  selector: 'app-month-navigator',
  standalone: true,
  imports: [NgIcon],
  providers: [
    provideIcons({
      heroChevronLeft,
      heroChevronRight,
    }),
  ],
  templateUrl: './month-navigator.component.html',
})
export class MonthNavigatorComponent {
  month = input.required<number>();
  year = input.required<number>();
  currentMonth = input.required<number>();
  currentYear = input.required<number>();

  monthChange = output<MonthYear>();

  private readonly monthNames = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ];

  label = computed(() => `${this.monthNames[this.month() - 1]} De ${this.year()}`);

  isOnCurrentMonth = computed(
    () => this.month() === this.currentMonth() && this.year() === this.currentYear(),
  );

  onPreviousMonth() {
    if (this.month() === 1) {
      this.monthChange.emit({ month: 12, year: this.year() - 1 });
    } else {
      this.monthChange.emit({ month: this.month() - 1, year: this.year() });
    }
  }

  onNextMonth() {
    if (this.month() === 12) {
      this.monthChange.emit({ month: 1, year: this.year() + 1 });
    } else {
      this.monthChange.emit({ month: this.month() + 1, year: this.year() });
    }
  }

  onBackToCurrentMonth() {
    this.monthChange.emit({ month: this.currentMonth(), year: this.currentYear() });
  }
}
