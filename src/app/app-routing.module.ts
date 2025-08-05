import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { HomeComponent } from './home/home.component'; // ✅ Import HomeComponent

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' }, // ✅ New homepage route
  {
    path: '',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'learner',
    loadChildren: () => import('./learner/learner.module').then(m => m.LearnerModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'instructor',
    loadChildren: () => import('./instructor/instructor.module').then(m => m.InstructorModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '' } // ✅ Redirect invalid paths to home
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}