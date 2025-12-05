// src/app/auth.ts

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService { 

  isAuthenticated(): boolean {
    const authStatus = localStorage.getItem('isLoggedIn');
    return authStatus === 'true';
  }

  // Фейкові дані: Admin / 12345
  login(username: string, password: string): boolean {
    const validUsername = 'Admin';
    const validPassword = '12345';

    if (username === validUsername && password === validPassword) {
      localStorage.setItem('isLoggedIn', 'true');
      return true;
    } else {
      return false;
    }
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
  }
}