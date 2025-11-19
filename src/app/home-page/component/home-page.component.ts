import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  filters,
  GetDbServiceService,
  product,
} from '../../get-data-db/get-db-service.service';
import { forkJoin, interval, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit, OnDestroy {
  constructor(
    private _getDB: GetDbServiceService,
    private cdr: ChangeDetectorRef
  ) {}

  public headerProducts!: product[];
  public allProduct!: product[];
  public bestDealProduct!: product;
  public bestDealProducts!: product[];
  public categoryProduct!: filters[];

  public $destory = new Subject<void>();

  public bestDealsInterval!: number;

  public ngOnInit(): void {
    forkJoin({
      filters: this._getDB.getFilters(),
      products: this._getDB.getProducts(),
    })
      .pipe(takeUntil(this.$destory))
      .subscribe({
        next: (res) => {
          this.allProduct = res.products;
          this.headerProducts = res.products.slice(0, 3);

          this.bestDealProduct = res.products[19];
          this.bestDealProducts = res.products.slice(10, 18);

          this.categoryProduct = res.filters;

          this.cdr.markForCheck();
        },
      });

    // localStorage.setItem("timer", String( Date.now() + 6000000 * 1000)) Установка таймера на 70 дней

    const savedTime: string | null = localStorage.getItem('timer');
    const endTime: number = Number(savedTime);
    this.bestDealsInterval = Math.floor((endTime - Date.now()) / 1000);

    interval(1000)
      .pipe(takeUntil(this.$destory))
      .subscribe(() => {
        this.bestDealsInterval--;
        this.cdr.markForCheck();
      });
  }

  public ngOnDestroy(): void {
    this.$destory.next();
    this.$destory.complete();
  }
}
