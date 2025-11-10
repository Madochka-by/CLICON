import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';
import { CommonModule } from '@angular/common';
import { GetServiceService } from '../get-product/get-service.service';

@Component({
  selector: 'app-short-cart',
  standalone: true,
  imports: [CommonModule],
  providers: [],
  templateUrl: './short-cart.component.html',
  styleUrl: './short-cart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShortCartComponent {
  constructor(public _getProduct: GetServiceService) {}

  @Input() obj!: product;
}
