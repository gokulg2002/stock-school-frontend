import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';

import { AdminDashboardComponent } from './admindashboard/admindashboard.component';
import { ManageUsersComponent } from './manage-users/manage-users.component';
import { PendingApprovalsComponent } from './pending-approvals/pending-approvals.component';

import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AdminDashboardComponent,
    ManageUsersComponent,
    PendingApprovalsComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    RouterModule
  ]
})
export class AdminModule { }
