import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';

@Component({
  selector: 'app-main-cart',
  standalone: true,
  imports: [],
  templateUrl: './main-cart.component.html',
  styleUrl: './main-cart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainCartComponent {
  @Input() obj!: product;
}
