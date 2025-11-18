import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  Renderer2,
  signal,
  SimpleChanges,
  WritableSignal,
} from '@angular/core';
import { product } from '../get-data-db/get-db-service.service';
import { GetServiceService } from '../get-product/get-service.service';
import { CommonModule } from '@angular/common';
import { CarouselModule } from 'primeng/carousel';
import { DropdownModule } from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';
import { LocalStorageService } from '../local-storage/local-storage.service';

@Component({
  selector: 'app-modal-window',
  standalone: true,
  imports: [CommonModule, CarouselModule, DropdownModule, FormsModule],
  templateUrl: './modal-window.component.html',
  styleUrls: ['./modal-window.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalWindowComponent implements OnChanges, OnInit {
  constructor(
    public _getProduct: GetServiceService,
    private render: Renderer2,
    public _localStroage: LocalStorageService
  ) {}

  @Input() obj?: product;
  @Output() isOpen: EventEmitter<boolean> = new EventEmitter<boolean>();

  public selectedIndex: string | null = null;
  public currentPicture!: string;

  public selectedSize!: string;
  public sizes!: string[];
  public selectedMemory!: string;
  public memories!: string[];
  public selectedStorage!: string;
  public storagies!: string[];
  public currentColor!: string;

  public currentColorIndex: number = 0;
  public amountProduct: WritableSignal<number> = signal(1);

  public imageList: string[] = [
    'assets/img/product22.png',
    'assets/img/product16.png',
    'assets/img/product11.png',
    'assets/img/product1.png',
    'assets/img/product2.png',
    'assets/img/product3.png',
    'assets/img/product13.png',
    'assets/img/product19.png',
    'assets/img/product21.png',
  ];

  public selectImage(index: string) {
    this.selectedIndex = index;
  }

  public plusCounter(): void {
    this.amountProduct.update((val: number) => val + 1);
  }

  public minusCounter(): void {
    if (this.amountProduct() > 1) {
      this.amountProduct.update((val: number) => val - 1);
    }
  }

  public ngOnInit(): void {
    this.currentPicture = this.obj!.image_url;
    this.imageList.unshift(this.obj!.image_url);
    this.selectedIndex = this.currentPicture;
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.render.addClass(document.body, 'no-scroll');
    }
  }

  public closeModal(): void {
    this.isOpen.emit(false);
    this.render.addClass(document.body, 'scroll');
  }
}
