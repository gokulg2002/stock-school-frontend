import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-learner-dashboard',
  templateUrl: './learnerdashboard.component.html',
  styleUrls: ['./learnerdashboard.component.css']
})
export class LearnerDashboardComponent implements OnInit {

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  goToMyCourses(): void {
    this.router.navigate(['/learner/my-courses']);
  }

  goToExploreCourses(): void {
    this.router.navigate(['/learner/explore-courses']);
  }
}
