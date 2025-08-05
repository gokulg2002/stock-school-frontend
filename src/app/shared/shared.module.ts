// src/app/shared/shared.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog'; // ✅ Import MatDialogModule

@NgModule({
  declarations: [
    NavbarComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    MatDialogModule // ✅ Add to imports
  ],
  exports: [
    NavbarComponent,
    MatDialogModule // ✅ Add to exports
  ]
})
export class SharedModule { }