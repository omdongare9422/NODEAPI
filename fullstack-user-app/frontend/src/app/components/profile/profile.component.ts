import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
  standalone: false
})
export class ProfileComponent implements OnInit {
  user: any = null;

  errorMessage = '';
  successMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.authService.getProfile().subscribe({
      next: (response: any) => {
        this.user = response.user;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Could not load profile';
      }
    });
  }

  updateProfile() {
    this.errorMessage = '';
    this.successMessage = '';

    const userId = this.user._id || this.user.id;

    const updatedData = {
      name: this.user.name,
      age: this.user.age,
      city: this.user.city
    };

    this.authService.updateUser(userId, updatedData).subscribe({
      next: (response: any) => {
        this.successMessage = 'Profile updated successfully';

        localStorage.setItem('user', JSON.stringify(response.user));

        this.loadProfile();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Profile update failed';
      }
    });
  }

  deleteAccount() {
    const confirmDelete = confirm(
      'Are you sure you want to delete your account?'
    );

    if (!confirmDelete) {
      return;
    }

    const userId = this.user._id || this.user.id;

    this.authService.deleteUser(userId).subscribe({
      next: () => {
        this.authService.logout();
        this.router.navigate(['/register']);
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Account delete failed';
      }
    });
  }
}
