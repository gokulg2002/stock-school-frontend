import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  id: number;
  title: string;
  description: string;
  duration?: string;
  instructorId?: number;
  instructorName?: string;
}

export interface EnrolledCourse {
  id: number;
  courseId: number;
  learnerId: number;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'http://localhost:8080/api/courses';
  private enrollmentUrl = 'http://localhost:8080/api/enrollments';

  constructor(private http: HttpClient) {}

  // Fetch all courses
  getAllCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.apiUrl}/get`);
  }

  // Fetch a single course by ID
  getCourseById(courseId: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${courseId}`);
  }

  // Update a course
  updateCourse(courseId: number, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/${courseId}`, course, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  // Fetch enrolled courses for a learner
  getEnrolledCourses(learnerId: number): Observable<EnrolledCourse[]> {
    return this.http.get<EnrolledCourse[]>(`${this.enrollmentUrl}/learner/${learnerId}`);
  }
}
