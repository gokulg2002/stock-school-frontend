import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id?: number;
  username: string;
  email: string;
  password?: string;
  role: string;
  status: string;
}

export interface EnrolledCourse {
  id?: number;
  courseId?: number;
  title?: string;
  completion?: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  addUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getPendingApprovals(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/pending`);
  }

  approveUser(userId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${userId}/approve`, {});
  }

  rejectUser(userId: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${userId}/reject`, {});
  }

  getEnrolledCoursesWithProgress(userId: number): Observable<EnrolledCourse[]> {
    return this.http.get<EnrolledCourse[]>(`${this.apiUrl}/${userId}/enrolled-courses`);
  }

  addEnrollment(enrollmentDto: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/enrollments`, enrollmentDto);
  }
}
