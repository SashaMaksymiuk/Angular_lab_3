// src/app/login/login.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <--- ДЛЯ [(ngModel)]
import { CommonModule } from '@angular/common'; // Для *ngIf
import { AuthService } from '../auth'; 

@Component({
  selector: 'app-login',
  templateUrl: './login.html', 
  styleUrls: ['./login.css'],
  standalone: true, // <--- ФІКС: ВСТАНОВЛЮЄМО ЯВНО STANDALONE
  imports: [FormsModule, CommonModule] // <--- ФІКС: ДОДАЄМО FormsModule
})
export class LoginComponent {
  // ... (логіка залишається тією ж)
  username = ''; 
  password = ''; 
  errorMessage = ''; 

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.errorMessage = ''; 
    const isAuthenticated = this.authService.login(this.username, this.password);

    if (isAuthenticated) {
      this.router.navigate(['/profile']); 
    } else {
      this.errorMessage = "Ім'я користувача або пароль введені не вірно"; 
    }
  }
}