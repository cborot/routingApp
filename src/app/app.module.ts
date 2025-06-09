import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { FormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AccueilComponent } from './accueil.component';
import { UsersComponent } from './users/users.component';
import { NavComponent } from './nav/nav.component';
import { defaultInterceptor } from './default.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    AccueilComponent,
    UsersComponent,
    NavComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [provideHttpClient(withInterceptors([defaultInterceptor]))],
  bootstrap: [AppComponent]
})
export class AppModule { }
