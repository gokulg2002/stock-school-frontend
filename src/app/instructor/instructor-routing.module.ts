import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ManageCoursesComponent } from './manage-courses/manage-courses.component';
import { ManageQuizzesComponent } from './manage-quizzes/manage-quizzes.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'manage-courses', component: ManageCoursesComponent },
  { path: 'manage-quizzes', component: ManageQuizzesComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InstructorRoutingModule { }