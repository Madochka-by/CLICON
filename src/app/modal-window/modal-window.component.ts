import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';
import { GetServiceService } from '../get-product/get-service.service';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-modal-window',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-window.component.html',
  styleUrls: ['./modal-window.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalWindowComponent implements OnInit, OnDestroy {
  constructor(
    public _getProduct: GetServiceService,
    private cdr: ChangeDetectorRef
  ) {}

  public obj?: product;
  public isOpen: boolean = false;
  private destroy$ = new Subject<void>();

  public ngOnInit(): void {
    this._getProduct.$currentProduct
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        this.obj = res!;
        this.isOpen = true;
        console.log('Получен товар:', this.obj);
        this.cdr.markForCheck();
      });
  }

  public closeModal(): void {
    this._getProduct.closeModal();
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
