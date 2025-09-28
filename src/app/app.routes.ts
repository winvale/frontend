import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { FlashcardsComponent } from './flashcards/flashcards.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'flashcards', component: FlashcardsComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
