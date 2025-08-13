// src/app/auth/register/register.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['LEARNER', Validators.required]  // Only Learner or Instructor allowed
    });
  }

  onRegister(): void {
    if (this.registerForm.invalid) return;

    this.errorMessage = '';
    this.successMessage = '';
    const newUser = this.registerForm.value;

    if (!['LEARNER', 'INSTRUCTOR'].includes(newUser.role)) {
      this.errorMessage = 'Invalid role selected.';
      return;
    }

    this.authService.register(newUser).subscribe({
      next: () => {
        this.successMessage = 'Registration successful! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Registration failed.';
      }
    });
  }
}
