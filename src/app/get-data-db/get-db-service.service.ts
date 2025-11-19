import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';

export interface filters {
  id: number;
  available_brands: string[];
  category_name: string;
  popular_tags: string;
  price_max: number;
  price_min: number;
  image: string;
}

export interface product {
  id: number;
  brand: string;
  category_name: string;
  description: string;
  image_url: string;
  in_stock: number;
  model: string;
  price: number;
  quantity: number;
  sku: string;
  colors: string[];
  size: string[];
  storage: string[];
  memory: string[];
}

@Injectable({
  providedIn: 'root',
})
export class GetDbServiceService {
  constructor(private _http: HttpClient) {}

  private $filters?: Observable<filters[]>;
  private $products?: Observable<product[]>;

  public getFilters(): Observable<filters[]> {
    this.$filters = this._http
      .get<filters[]>(
        'https://clicon-shop-default-rtdb.firebaseio.com/filters.json'
      )
      .pipe(shareReplay(1));
    return this.$filters;
  }

  public getProducts(): Observable<product[]> {
    this.$products = this._http
      .get<product[]>(
        'https://clicon-shop-default-rtdb.firebaseio.com/products.json'
      )
      .pipe(shareReplay(1));

    return this.$products;
  }
}
