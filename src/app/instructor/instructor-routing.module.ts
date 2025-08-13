import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InstructorDashboardComponent } from './instructordashboard/instructordashboard.component';
import { ManageQuizzesComponent } from './manage-quizzes/manage-quizzes.component';

import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/role.guard';

const routes: Routes = [
  {
    path: '',
    component: InstructorDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['instructor'] }
  },
  {
    path: 'manage-quizzes',
    component: ManageQuizzesComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['instructor'] }
  },
  // Optionally catch all unknown paths under /instructor and redirect
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InstructorRoutingModule {}
