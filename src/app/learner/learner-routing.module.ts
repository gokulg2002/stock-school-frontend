import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LearnerDashboardComponent } from './learnerdashboard/learnerdashboard.component';
import { CoursesComponent } from './courses/courses.component';
import { QuizComponent } from './quiz/quiz.component';

import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/role.guard';

const routes: Routes = [
  {
    path: '',
    component: LearnerDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['learner'] },
    children: [
      { path: 'my-courses', component: CoursesComponent },
      { path: 'explore-courses', component: CoursesComponent },
      { path: '', redirectTo: 'my-courses', pathMatch: 'full' }
    ]
  },
  {
    path: 'quiz/:id',
    component: QuizComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['learner'] }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LearnerRoutingModule {}
