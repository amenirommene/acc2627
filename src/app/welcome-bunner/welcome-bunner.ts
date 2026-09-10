import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-welcome-bunner',
  templateUrl: './welcome-bunner.html',
  styleUrl: './welcome-bunner.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WelcomeBunner {}
