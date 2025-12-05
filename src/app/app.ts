// src/app/app.ts

import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router'; // Додано RouterLinkActive
import { CommonModule } from '@angular/common'; // Для *ngIf
import { AuthService } from './auth'; 

@Component({
  selector: 'app-root',
  templateUrl: './app.html', 
  styleUrls: ['./app.css'],
  standalone: true, // <--- ФІКС: ВСТАНОВЛЮЄМО ЯВНО STANDALONE
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive // <--- ФІКС: Для роботи routerLinkActiveOptions
  ]
})
export class AppComponent {
  constructor(private authService: AuthService, private router: Router) {}
  // ... (логіка залишається тією ж)
  get isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']); 
  }
}