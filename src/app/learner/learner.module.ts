import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LearnerRoutingModule } from './learner-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CoursesComponent } from './courses/courses.component';
import { QuizComponent } from './quiz/quiz.component';

@NgModule({
  declarations: [
    DashboardComponent,
    CoursesComponent,
    QuizComponent
  ],
  imports: [
    CommonModule,
    LearnerRoutingModule
  ]
})
export class LearnerModule { }