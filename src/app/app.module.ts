import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { GetDbServiceService } from './get-data-db/get-db-service.service';
import { HttpClientModule } from '@angular/common/http';
import { ModalWindowComponent } from './modal-window/modal-window.component';
import { HomePageModule } from './home-page/home-page.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HeaderComponent,
    HttpClientModule,
    ModalWindowComponent,
    HomePageModule,
  ],
  providers: [GetDbServiceService],
  bootstrap: [AppComponent],
})
export class AppModule {}
