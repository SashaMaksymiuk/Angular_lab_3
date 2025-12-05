// src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

// Ми більше не імпортуємо Forms/HttpClient тут, щоб уникнути помилок. 
// Їх буде імпортовано в AppComponent.

import { AppComponent } from './app/app'; 
import { routes } from './app/app-routing.module'; 

// Створюємо масив провайдерів
const appProviders = [
  // Включаємо Router, використовуючи ваші маршрути
  provideRouter(routes), 
];

// Запускаємо головний компонент з провайдерами
bootstrapApplication(AppComponent, {
  providers: appProviders
})
.catch(err => console.error(err));