import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InstructorRoutingModule } from './instructor-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ManageCoursesComponent } from './manage-courses/manage-courses.component';
import { ManageQuizzesComponent } from './manage-quizzes/manage-quizzes.component';

@NgModule({
  declarations: [
    DashboardComponent,
    ManageCoursesComponent,
    ManageQuizzesComponent
  ],
  imports: [
    CommonModule,
    InstructorRoutingModule
  ]
})
export class InstructorModule { }