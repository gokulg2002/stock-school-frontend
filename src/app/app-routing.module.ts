import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


const routes: Routes = [
  // Redirect empty path to instructor dashboard or manage-courses
  { path: '', redirectTo: '/instructor/manage-courses', pathMatch: 'full' },


  // Lazy load the instructor module
  {
    path: 'instructor',
    loadChildren: () => import('./instructor/instructor.module').then(m => m.InstructorModule)
  },


  // Wildcard route as fallback
  { path: '**', redirectTo: '/instructor/manage-courses' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {} 