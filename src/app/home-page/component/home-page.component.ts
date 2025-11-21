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

  public selectedCategoryFeatured?: string;

  public headerProducts!: product[];
  public allProduct!: product[];
  public bestDealProduct!: product;
  public bestDealProducts!: product[];
  public categoryProduct!: filters[];
  public feauteredCategoryProduct!: filters[];
  public feauteredProduct!: product[];

  public $destory = new Subject<void>();

  public bestDealsInterval!: number;
  public feauteredProductActive!: number;

  public responsiveOptions!: {
    breakpoint: string;
    numVisible: number;
    numScroll: number;
  }[];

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

          this.feauteredCategoryProduct = res.filters.slice(0, 2);
          this.selectedCategoryFeatured =
            this.feauteredCategoryProduct[0].category_name;
          this.feauteredProduct = res.products.slice(0, 8);
          this.feauteredProductActive = 3;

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

    this.responsiveOptions = [
      {
        breakpoint: '1500px',
        numVisible: 6,
        numScroll: 3,
      },
      {
        breakpoint: '1240',
        numVisible: 4,
        numScroll: 2,
      },
      {
        breakpoint: '767px',
        numVisible: 1,
        numScroll: 1,
      },
    ];
  }

  public selectCategoryForFeautered(category: string, active: number): void {
    this.feauteredProductActive = active;

    if (category != 'All Product') {
      this.feauteredProduct = this.allProduct
        .filter((elem: product) => {
          return elem.category_name == category ? elem : '';
        })
        .slice(0, 8);
    } else {
      this.feauteredProduct = this.allProduct.slice(0, 8);
    }
  }

  public ngOnDestroy(): void {
    this.$destory.next();
    this.$destory.complete();
  }
}
