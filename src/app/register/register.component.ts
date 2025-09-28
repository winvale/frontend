import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  loading = false;
  error = '';
  success = '';

  plans = [
    { value: 'GRATUITO', label: 'Gratuito' },
    { value: 'PREMIUM', label: 'Premium' }
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      nombre: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      tipoPlan: ['GRATUITO', Validators.required]
    });
  }

  ngOnInit() {
    this.authService.ping().subscribe({
      next: (response) => console.log('Ping response:', response),
      error: (err) => console.error('Ping error:', err)
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.loading = true;
      this.error = '';
      this.success = '';
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
          this.success = 'Registration successful! Please check your email to verify your account.';
          this.loading = false;
        },
        error: (err) => {
          if (err.status === 409) {
            this.error = err.error?.message || 'This email is already registered. Please use a different email or try logging in.';
          } else {
            this.error = 'Registration failed. Please try again.';
          }
          this.loading = false;
        }
      });
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
