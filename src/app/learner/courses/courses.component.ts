import { Component, OnInit } from '@angular/core';
import { CourseService, Course, EnrolledCourse } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  enrolledCourses: EnrolledCourse[] = [];
  learnerId!: number;
  loading: boolean = false;
  error: string = '';

  constructor(
    private courseService: CourseService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser(); // ✅ fixed
    if (user && user.id) {
      this.learnerId = user.id;
      this.loadCourses();
      this.loadEnrolledCourses();
    }
  }

  loadCourses(): void {
    this.loading = true;
    this.courseService.getAllCourses().subscribe({
      next: (data) => {
        this.courses = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load courses';
        this.loading = false;
      }
    });
  }

  loadEnrolledCourses(): void {
    this.courseService.getEnrolledCourses(this.learnerId).subscribe({
      next: (data) => {
        this.enrolledCourses = data;
      },
      error: () => {
        this.error = 'Failed to load enrolled courses';
      }
    });
  }

  isEnrolled(courseId: number): boolean {
    return this.enrolledCourses.some(ec => ec.courseId === courseId);
  }

  enroll(courseId: number): void {
    console.log(`Enroll in course ID: ${courseId}`);
  }
}
