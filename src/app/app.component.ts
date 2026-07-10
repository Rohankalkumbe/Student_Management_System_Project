import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  template: `
    <div class="flex min-h-screen flex-col">
      @if (authService.isLoggedIn()) {
        <app-navbar />
      }
      <main class="flex-1 bg-gradient-to-br from-slate-50 to-blue-50">
        <router-outlet />
      </main>
      @if (authService.isLoggedIn()) {
        <footer class="bg-gradient-to-r from-blue-700 to-indigo-800 py-4 text-center">
          <p class="text-sm text-blue-200">
            Student Management System · Built with Angular 21 + .NET 10
          </p>
        </footer>
      }
    </div>
  `
})
export class AppComponent {
  constructor(public authService: AuthService) {}
}
