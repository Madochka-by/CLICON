import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomePageComponent } from './component/home-page.component';
import { HomePageRouting } from './home-page-routing.module';
import { CarouselModule } from 'primeng/carousel';
import { CountDownPipe } from './pipe/count-down.pipe';
import { MainCartComponent } from '../main-cart/main-cart.component';
import { FormsModule } from "@angular/forms";

@NgModule({
  declarations: [HomePageComponent, CountDownPipe],
  imports: [CommonModule, HomePageRouting, CarouselModule, MainCartComponent, FormsModule],
  exports: [HomePageComponent],
})
export class HomePageModule {}
