

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HotelCardComponent } from '../../components/hotel-card/hotel-card.component';


@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    NavbarComponent,
    HotelCardComponent
  ],
  imports: [
    CommonModule,
    SharedRoutingModule
  ], 

    exports: [
       HeaderComponent,
       FooterComponent,
       NavbarComponent,
       HotelCardComponent
    ]
})
export class SharedModule { }
