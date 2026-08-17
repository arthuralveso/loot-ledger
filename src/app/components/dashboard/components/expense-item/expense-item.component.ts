import { Component, input, OnInit } from '@angular/core';
import { CardComponent } from '../../../../../shared/components/card/card.component';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroArrowTrendingDown,
  heroArrowTrendingUp,
  heroWallet,
} from '@ng-icons/heroicons/outline';
import { ECategory } from '../../../../../shared/enums/category.enum';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-item',
  templateUrl: './expense-item.component.html',
  styleUrls: ['./expense-item.component.css'],
  imports: [CommonModule, CardComponent, NgIcon],
  providers: [
    provideIcons({
      heroArrowTrendingUp,
      heroArrowTrendingDown,
      heroWallet,
    }),
  ],
})
export class ExpenseItemComponent implements OnInit {
  category = input.required<ECategory>();
  amount = input.required<number>();
  previousAmount = input<number | null>(null);

  categoryEnum = ECategory;

  constructor() {}

  ngOnInit() {}
}
