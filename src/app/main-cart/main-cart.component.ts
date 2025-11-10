import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-main-cart',
  standalone: true,
  imports: [],
  templateUrl: './main-cart.component.html',
  styleUrl: './main-cart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainCartComponent {}
