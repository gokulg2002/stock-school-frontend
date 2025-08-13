// src/app/learner/learner.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LearnerRoutingModule } from './learner-routing.module';

import { LearnerDashboardComponent } from './learnerdashboard/learnerdashboard.component';
import { CoursesComponent } from './courses/courses.component';
import { QuizComponent } from './quiz/quiz.component';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    LearnerDashboardComponent,
    CoursesComponent,
    QuizComponent
  ],
  imports: [
    CommonModule,
    LearnerRoutingModule,
    MatTableModule,
    MatButtonModule,
    MatListModule,
    RouterModule
  ]
})
export class LearnerModule { }
