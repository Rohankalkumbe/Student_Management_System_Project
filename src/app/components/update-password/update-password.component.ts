import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-update-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './update-password.component.html'
})
export class UpdatePasswordComponent {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    if (!this.username.trim() || !this.email.trim()) return void (this.errorMessage = 'Enter your username and email address.');
    if (this.password.length < 6) return void (this.errorMessage = 'Password must be at least 6 characters.');
    if (this.password !== this.confirmPassword) return void (this.errorMessage = 'Passwords do not match.');

    const result = this.authService.updatePassword(this.username, this.email, this.password);
    if (result.success) {
      this.successMessage = result.message;
      setTimeout(() => this.router.navigate(['/login']), 1000);
    } else {
      this.errorMessage = result.message;
    }
  }
}
