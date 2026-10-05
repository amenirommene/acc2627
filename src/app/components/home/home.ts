// src/app/home/home.ts
import { Component, inject,  } from '@angular/core';
import { isActive, Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl:'./home.html',
  styleUrl: './home.css',
})
export class Home {
 
}