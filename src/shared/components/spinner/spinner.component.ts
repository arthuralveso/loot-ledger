import { Component, input } from '@angular/core';

@Component({
  selector: 'app-spinner',
  standalone: true,
  template: `
    <div [class.py-8]="!compact()">
      <div
        class="border-4 border-border border-t-link rounded-full animate-spin"
        [class.w-8]="!compact()"
        [class.h-8]="!compact()"
        [class.w-4]="compact()"
        [class.h-4]="compact()"
      ></div>
    </div>
  `,
})
export class SpinnerComponent {
  compact = input(false);
}
