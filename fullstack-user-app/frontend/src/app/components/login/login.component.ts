import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  standalone: false
})
export class LoginComponent {
  loginData = {
    email: '',
    password: ''
  };

  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  login() {
    this.errorMessage = '';

    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        this.authService.saveLoginData(response.token, response.user);
        this.router.navigate(['/profile']);
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Login failed';
        this.cdr.detectChanges();
      }
    });
  }
}
