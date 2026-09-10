import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AcceuilComponent } from './acceuil/acceuil';

@Component({
  selector: 'app-root',
  imports: [
    AcceuilComponent,
    RouterOutlet,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MyFirstApp');
}
