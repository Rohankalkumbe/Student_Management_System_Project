import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({ selector: 'app-register', standalone: true, imports: [CommonModule, FormsModule, RouterModule], templateUrl: './register.component.html' })
export class RegisterComponent {
  name = '';
  email = '';
  username = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;
  showPassword = false;
  showConfirmPassword = false;

  constructor(private authService: AuthService, private router: Router) {
    if (this.authService.isLoggedIn()) this.router.navigate(['/']);
  }

  onRegister(): void {
    this.errorMessage = '';
    if (!this.name.trim()) return void (this.errorMessage = 'Please enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(this.email.trim())) return void (this.errorMessage = 'Please enter a valid email address.');
    if (this.username.trim().length < 3) return void (this.errorMessage = 'Username must be at least 3 characters.');
    if (this.password.length < 6) return void (this.errorMessage = 'Password must be at least 6 characters.');
    if (this.password !== this.confirmPassword) return void (this.errorMessage = 'Passwords do not match.');

    const result = this.authService.register(this.name.trim(), this.email.trim(), this.username.trim(), this.password);
    if (result.success) this.router.navigate(['/login']);
    else this.errorMessage = result.message;
  }

  togglePassword(): void { this.showPassword = !this.showPassword; }
  toggleConfirmPassword(): void { this.showConfirmPassword = !this.showConfirmPassword; }
}
