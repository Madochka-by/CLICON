import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  GetDbServiceService,
  product,
} from '../../get-data-db/get-db-service.service';
import { interval, Subject, takeUntil } from 'rxjs';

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

  public $destory = new Subject<void>();

  public bestDealsInterval!: number;

  public ngOnInit(): void {
    this._getDB
      .getProducts()
      .pipe(takeUntil(this.$destory))
      .subscribe((res: product[]) => {
        this.allProduct = res;
        this.headerProducts = res.slice(0, 3);

        this.bestDealProduct = res[19];
        this.bestDealProducts = res.slice(10, 18);

        console.log(this.bestDealProducts);

        this.cdr.markForCheck();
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
