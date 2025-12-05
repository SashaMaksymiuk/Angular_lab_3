// src/app/home/home.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Для простих директив

@Component({
  selector: 'app-home',
  templateUrl: './home.html', 
  styleUrls: ['./home.css'],
  standalone: true, // <--- КРИТИЧНО!
  imports: [CommonModule]
})
export class HomeComponent { 
}