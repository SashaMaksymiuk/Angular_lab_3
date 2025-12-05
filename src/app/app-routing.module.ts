// src/app/app-routing.module.ts

import { Routes } from '@angular/router';

// Імпорти компонентів
import { HomeComponent } from './home/home';
import { LoginComponent } from './login/login';
import { NewsComponent } from './news/news';
import { ProfileComponent } from './profile/profile';
import { authGuard } from './auth-guard'; 

export const routes: Routes = [ // <--- Експортуємо лише масив Routes
  { path: '', component: HomeComponent, title: 'Головна' },
  { path: 'login', component: LoginComponent, title: 'Вхід' },
  { path: 'news', component: NewsComponent, title: 'Новини' },
  { 
    path: 'profile', 
    component: ProfileComponent, 
    canActivate: [authGuard], 
    title: 'Профіль' 
  },
  { path: '**', redirectTo: '' } 
];
// !!! ВИДАЛІТЬ УСІ @NgModule ІМПОРТИ ТА ДЕКОРАТОРИ, ЯКЩО ВОНИ ЗАЛИШИЛИСЬ