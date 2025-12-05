// src/app/news/news.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news',
  templateUrl: './news.html', 
  styleUrls: ['./news.css'],
  standalone: true, // <--- КРИТИЧНО!
  imports: [CommonModule]
})
export class NewsComponent { 
}