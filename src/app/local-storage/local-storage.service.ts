import { Injectable, signal, WritableSignal } from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

export interface bagItems {
  SKU: string;
  amount: number;
  totalPrice: number;
  currentPrice: number;
  img: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  constructor() {}

  public $bagItems: BehaviorSubject<bagItems[]> = new BehaviorSubject<
    bagItems[]
  >(JSON.parse(localStorage.getItem('bagItems') || '[]'));

  private updateLocalStorage(items: bagItems[]): void {
    localStorage.setItem('bagItems', JSON.stringify(items));
    this.$bagItems.next(items);
  }

  public addToBag(obj: product, _amount: number): void {
    const bagItems: bagItems[] = JSON.parse(
      localStorage.getItem('bagItems') || '[]'
    );

    const item: bagItems = {
      SKU: obj.sku,
      amount: _amount === 1 ? 1 : _amount,
      totalPrice: obj.price,
      currentPrice: obj.price * _amount,
      img: obj.image_url,
      name: obj.model,
    };

    const temp: bagItems | undefined = bagItems.find(
      (product: bagItems) => product.SKU == item.SKU
    );

    temp ? (temp.amount = temp.amount + _amount) : bagItems.push(item);
    temp ? (temp.currentPrice = temp.totalPrice * temp.amount) : '';

    this.updateLocalStorage(bagItems);
  }

  public deleteBag(index: number): void {
    const bagItems: bagItems[] = JSON.parse(
      localStorage.getItem('bagItems') || '[]'
    );
    bagItems.splice(index, 1);

    this.updateLocalStorage(bagItems);
  }
}
