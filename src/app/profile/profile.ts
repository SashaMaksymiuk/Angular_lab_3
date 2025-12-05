// src/app/profile/profile.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html', 
  styleUrls: ['./profile.css'],
  standalone: true, // <--- КРИТИЧНО!
  imports: [CommonModule]
})
export class ProfileComponent { 
}