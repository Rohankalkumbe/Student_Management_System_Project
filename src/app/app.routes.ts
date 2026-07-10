import { Routes } from '@angular/router';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { UpdatePasswordComponent } from './components/update-password/update-password.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: 'update-password',
    component: UpdatePasswordComponent
  },
  {
    path: '',
    component: StudentListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'add',
    component: StudentFormComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'edit/:id',
    component: StudentFormComponent,
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
