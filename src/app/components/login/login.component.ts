import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html'  // ✅ correct filename
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  onLogin() {
    if (!this.username.trim()) {
      this.errorMessage = '⚠️ Please enter your username.';
      return;
    }
    if (!this.password.trim()) {
      this.errorMessage = '⚠️ Please enter your password.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    setTimeout(() => {
      const success = this.authService.login(
        this.username.trim(),
        this.password.trim()
      );
      if (success) {
        this.router.navigate(['/']);
      } else {
        this.errorMessage = '❌ Invalid username or password. Try again!';
        this.isLoading = false;
      }
    }, 800);
  }

  onGoogleLogin() {
    this.isLoading = true;
    setTimeout(() => {
      this.authService.googleLogin();
    }, 1000);
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}