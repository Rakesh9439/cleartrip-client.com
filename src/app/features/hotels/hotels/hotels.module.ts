import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HotelsRoutingModule } from './hotels-routing.module';
import { HotelListComponent } from '../pages/hotel-list/hotel-list.component';
import { SharedModule } from 'src/app/shared/models/shared/shared.module';


@NgModule({
  declarations: [
    HotelListComponent
  ],
  imports: [
    CommonModule,
    HotelsRoutingModule,
    SharedModule
  ]
})
export class HotelsModule { }
