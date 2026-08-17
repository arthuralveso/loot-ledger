import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroHome,
  heroCheckCircle,
  heroArrowPath,
  heroCreditCard,
  heroCalendarDays,
} from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css'],
  imports: [RouterLink, RouterLinkActive, NgIcon],
  providers: [
    provideIcons({
      heroHome,
      heroCheckCircle,
      heroArrowPath,
      heroCreditCard,
      heroCalendarDays,
    }),
  ],
})
export class NavBarComponent {
  private router = inject(Router);

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }

  readonly navItems = [
    { icon: 'heroHome', label: 'Início', route: '/' },
    { icon: 'heroCheckCircle', label: 'Lançamentos', route: '/lancamentos' },
    { icon: 'heroArrowPath', label: 'Fixas', route: '/fixas' },
    { icon: 'heroCreditCard', label: 'Cartões', route: '/cartoes' },
    { icon: 'heroCalendarDays', label: 'Ano', route: '/ano' },
  ];
}
