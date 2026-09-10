import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Conference {
  title: string;
  location: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-conference-list',
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceList {
  protected readonly conferences = this.shuffle([
    {
      title: 'L’intelligence artificielle au quotidien',
      location: 'Paris',
      date: '12 octobre 2026',
      category: 'Technologie',
    },
    {
      title: 'Design inclusif : penser pour tous',
      location: 'Lyon',
      date: '19 octobre 2026',
      category: 'Design',
    },
    {
      title: 'Les villes durables de demain',
      location: 'Marseille',
      date: '4 novembre 2026',
      category: 'Innovation',
    },
    {
      title: 'Entreprendre avec impact',
      location: 'Toulouse',
      date: '18 novembre 2026',
      category: 'Société',
    },
  ]);

  private shuffle(conferences: Conference[]): Conference[] {
    const shuffled = [...conferences];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }

    return shuffled;
  }
}
