import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserPageComponent } from './component/user-page.component';
import { UserPageRouting } from './user-page-routing.module';

@NgModule({
  declarations: [UserPageComponent],
  imports: [CommonModule],
  exports: [UserPageRouting, UserPageComponent],
})
export class UserPageModule {}
