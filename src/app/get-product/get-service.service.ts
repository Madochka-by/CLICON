import { Injectable } from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';

@Injectable({
  providedIn: 'root',
})
export class GetServiceService {
  constructor() {}

  private obj?: product[];
  private currProduct?: product;

  public get(allProduct: product[]): void {
    this.obj = allProduct;
  }

  public getCurrentProduct(index: number): void {
    const found: product | undefined = this.obj?.find(
      (product: product) => product.id == index
    );
    this.currProduct = found!;
  }

  get getCurProd(): product | undefined {
    return this.currProduct;
  }
}
