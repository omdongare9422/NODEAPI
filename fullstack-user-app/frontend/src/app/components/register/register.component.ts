import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
  standalone: false
})
export class RegisterComponent {
  user = {
    name: '',
    email: '',
    password: '',
    age: null,
    city: ''
  };

  errorMessage = '';
  successMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  register() {
    console.log('Register method called', this.user);
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register(this.user).subscribe({
      next: (response: any) => {
        this.successMessage = 'Registration successful';
        this.cdr.detectChanges();

        this.authService.saveLoginData(response.token, response.user);

        setTimeout(() => {
          this.router.navigate(['/profile']);
        }, 800);
      },
      error: (error) => {
        console.error('API Error:', error);
        this.errorMessage =
          error.error?.message || 'Registration failed';
        console.log('Set errorMessage to:', this.errorMessage);
        this.cdr.detectChanges();
      }
    });
  }
}
