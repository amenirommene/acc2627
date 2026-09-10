import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CalendarComponent } from '../calendar/calendar';
import { ConferenceList } from '../conference-list/conference-list';
import { Search } from '../search/search';
import { SpeakerComponent } from '../speakers/speakers';
import { WelcomeBunner } from '../welcome-bunner/welcome-bunner';

@Component({
  selector: 'app-home',
  imports: [WelcomeBunner, Search, ConferenceList, CalendarComponent, SpeakerComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}