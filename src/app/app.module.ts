
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';


import { AuthModule } from './features/auth/auth/auth.module';
import { HomeModule } from './features/home/home/home.module';
import { SharedModule } from './shared/models/shared/shared.module';
import { HotelsModule } from './features/hotels/hotels/hotels.module';











@NgModule({
  declarations: [
    AppComponent,
   
    
   
    
    
   
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
     SharedModule,
    
     HomeModule,
     AuthModule,
     HotelsModule
     
    
     
    
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
