import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConferenceForm } from './components/conference-form/conference-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ConferenceForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('MyFirstApp');
}
