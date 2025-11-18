import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DropdownModule } from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import {
  filters,
  GetDbServiceService,
  product,
} from '../get-data-db/get-db-service.service';
import { forkJoin, Subject, Subscription, takeUntil } from 'rxjs';
import { ShortCartComponent } from '../short-cart/short-cart.component';
import { GetServiceService } from '../get-product/get-service.service';
import { ModalWindowComponent } from '../modal-window/modal-window.component';
import {
  bagItems,
  LocalStorageService,
} from '../local-storage/local-storage.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    BrowserAnimationsModule,
    DropdownModule,
    FormsModule,
    PasswordModule,
    ShortCartComponent,
    ModalWindowComponent,
  ],
  providers: [GetServiceService],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit, OnDestroy {
  constructor(
    private cdr: ChangeDetectorRef,
    public _getDB: GetDbServiceService,
    public _getProd: GetServiceService,
    public _localStorage: LocalStorageService
  ) {}

  public modalOpen: boolean = false;
  public reklama: boolean = true;
  public dropDown: boolean = false;
  public categoryPopUp: boolean = false;
  public popUp: { bag: boolean; login: boolean } = {
    bag: false,
    login: false,
  };

  public navigation?: { label: string; icons: string; active: boolean }[] = [
    { label: 'Track Order', icons: 'pi pi-map-marker', active: false },
    { label: 'Compare', icons: 'pi pi-sync', active: false },
    { label: 'Customer Support', icons: 'pi pi-headphones', active: false },
    { label: 'Need Help', icons: 'pi pi-info-circle', active: false },
  ];
  public languages: { language: string; code: string }[] = [
    { language: 'Eng', code: 'en' },
    { language: 'Rus', code: 'ru' },
  ];
  public price: { price: string; code: string }[] = [
    { price: 'Dollar (USD)', code: 'USD' },
    { price: 'Euro (EUR)', code: 'EUR' },
  ];
  public selectedLanguage!: { language: string; code: string };

  public filters!: string[];
  public avaliableBrand?: string[];
  public password!: string;
  public selectedPrice!: string;
  public currentCategory!: string;

  public dropdownActive?: number;
  public brandActive?: number;
  public subTotalPriceBag: number = 0;

  public allFilters!: filters[];
  public allProuct!: product[];
  public featuredProduct!: product[];
  public localStorageData!: bagItems[];

  public timeOut!: ReturnType<typeof setTimeout>;
  public $subscribe = new Subject<void>();

  public ngOnInit(): void {
    this.selectedPrice = this.price[0].code;
    this.selectedLanguage = this.languages[0];

    forkJoin({
      filters: this._getDB.getFilters(),
      products: this._getDB.getProducts(),
    })
      .pipe(takeUntil(this.$subscribe))
      .subscribe({
        next: (res) => {
          this.allFilters = res.filters;
          this.filters = res.filters.map((item: filters) => item.category_name);

          this.allProuct = res.products;
          this.featuredProduct = this.allProuct.slice(0, 3);

          this._getProd.get(res.products);

          this.cdr.markForCheck();
        },
        error: (err) => console.error(err),
      });
  }

  public timer(dropdown: 'bag' | 'login'): void {
    this.popUp[dropdown] = true;

    this.timeOut = setTimeout(() => {
      this.cdr.markForCheck();
      this.popUp[dropdown] = false;
    }, 700);
  }

  public resetNavigation(): void {
    this.navigation?.forEach(
      (li: { label: string; icons: string; active: boolean }) => {
        li.active = false;
      }
    );
  }

  public resetCategory(): void {
    if (this.dropDown == false) {
      this.avaliableBrand = undefined;
      this.dropdownActive = undefined;
      this.brandActive = undefined;
    }
  }

  public choosenCategory(category: string, index: number): void {
    this.avaliableBrand = this.allFilters[index].available_brands;
  }

  public clearTimer(): void {
    clearTimeout(this.timeOut);
  }

  public filterProduct(curBrand: string): product[] {
    this.featuredProduct = this.allProuct.filter(
      (prod: product) =>
        prod.brand == curBrand && prod.category_name == this.currentCategory
    );

    return this.featuredProduct.slice(0, 3);
  }

  public getLocalStorage(): void {
    this._localStorage.$bagItems
      .pipe(takeUntil(this.$subscribe))
      .subscribe((res: bagItems[]) => {
        this.localStorageData = res;
      });

    this.sumTotalPrice();
  }

  public sumTotalPrice(): void {
    this.subTotalPriceBag = 0;
    this.localStorageData.forEach((item: bagItems) => {
      this.subTotalPriceBag += item.currentPrice;
    });
  }

  public ngOnDestroy(): void {
    clearTimeout(this.timeOut);
    this.$subscribe.next();
    this.$subscribe.complete();
  }
}
