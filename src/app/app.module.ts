// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Routing
import { AppRoutingModule } from './app-routing.module';

// Root component
import { AppComponent } from './app.component';

// Shared module (containing Navbar, dialogs, shared Material modules)
import { SharedModule } from './shared/shared.module';

// Angular Material modules you need globally
import { MatSnackBarModule } from '@angular/material/snack-bar';

// Interceptors
import { TokenInterceptor } from './interceptors/token.interceptor';

// Auth module (for login, register components)
// Lazy loaded in routing, but can import here if using components here
import { AuthModule } from './auth/auth.module';

// Home component
import { HomeComponent } from './home/home.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    SharedModule,
    MatSnackBarModule,
    AuthModule // optional: often lazy loaded, but include if you use auth components here
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
