import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface AppUser {
  username: string;
  password: string;
  name: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly usersKey = 'registeredUsers';
  private readonly defaultUsers: AppUser[] = [
    { username: 'admin', password: 'admin123', name: 'Admin User', email: 'admin@sms.com', role: 'Admin' },
    { username: 'rohan', password: 'rohan123', name: 'Rohan Kalkumbe', email: 'rohan@sms.com', role: 'Manager' },
    { username: 'student', password: 'student123', name: 'Student User', email: 'student@sms.com', role: 'Viewer' }
  ];

  constructor(private router: Router) {
    if (!localStorage.getItem(this.usersKey)) this.saveUsers(this.defaultUsers);
  }

  getUsers(): AppUser[] {
    try {
      const storedUsers = localStorage.getItem(this.usersKey);
      return storedUsers ? JSON.parse(storedUsers) : [...this.defaultUsers];
    } catch {
      this.saveUsers(this.defaultUsers);
      return [...this.defaultUsers];
    }
  }

  register(name: string, email: string, username: string, password: string): { success: boolean; message: string } {
    const users = this.getUsers();
    const normalizedUsername = username.toLowerCase();
    const normalizedEmail = email.toLowerCase();
    if (users.some((user) => user.username.toLowerCase() === normalizedUsername)) return { success: false, message: 'Username is already taken.' };
    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) return { success: false, message: 'Email is already registered. Please sign in.' };

    users.push({ username: normalizedUsername, password, name, email: normalizedEmail, role: 'Viewer' });
    this.saveUsers(users);
    return { success: true, message: 'Account created successfully.' };
  }

  updatePassword(username: string, email: string, newPassword: string): { success: boolean; message: string } {
    const user = this.getUsers().find((item) => item.username.toLowerCase() === username.trim().toLowerCase() && item.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) return { success: false, message: 'No account matches that username and email.' };
    user.password = newPassword;
    this.saveUsers(this.getUsers().map((item) => item.username === user.username ? user : item));
    return { success: true, message: 'Password updated. You can now sign in.' };
  }

  login(username: string, password: string): boolean {
    const user = this.getUsers().find((item) => item.username.toLowerCase() === username.trim().toLowerCase() && item.password === password);
    if (!user) return false;
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
    return true;
  }

  googleLogin(): void {
    localStorage.setItem('currentUser', JSON.stringify({ username: 'google_user', name: 'Google User', role: 'Viewer', email: 'user@gmail.com' }));
    localStorage.setItem('isLoggedIn', 'true');
    this.router.navigate(['/']);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean { return localStorage.getItem('isLoggedIn') === 'true'; }
  getCurrentUser(): AppUser | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  private saveUsers(users: AppUser[]): void { localStorage.setItem(this.usersKey, JSON.stringify(users)); }
}
