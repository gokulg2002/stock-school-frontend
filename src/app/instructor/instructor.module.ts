import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { InstructorRoutingModule } from './instructor-routing.module';
import { InstructorDashboardComponent } from './instructordashboard/instructordashboard.component';
import { ManageQuizzesComponent } from './manage-quizzes/manage-quizzes.component';

@NgModule({
  declarations: [
    InstructorDashboardComponent,
    ManageQuizzesComponent
    // Removed ManageCoursesComponent and EditCourseComponent since they no longer exist
  ],
  imports: [
    CommonModule,
    FormsModule,
    InstructorRoutingModule
  ]
})
export class InstructorModule {}
