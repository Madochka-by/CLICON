import { Injectable } from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GetServiceService {
  constructor() {}

  private obj?: product[];
  private currentProductSubject = new BehaviorSubject<product | null>(null);
  public $currentProduct = this.currentProductSubject.asObservable();

  public get(allProduct: product[]): void {
    this.obj = allProduct;
  }

  public getCurrentProduct(index: number): void {
    const found: product | undefined = this.obj?.find(
      (product: product) => product.id == index
    );
    this.currentProductSubject.next(found!);
  }

  public closeModal(): void {
    this.currentProductSubject.next(null);
  }
}
