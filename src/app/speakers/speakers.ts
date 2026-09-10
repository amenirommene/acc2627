import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Speaker {
  name: string;
  role: string;
  topic: string;
}

@Component({
  selector: 'app-speakers',
  templateUrl: './speakers.html',
  styleUrl: './speakers.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeakerComponent {
  protected readonly speakers = this.shuffle([
    {
      name: 'Lina Morel',
      role: 'Architecte cloud',
      topic: 'Construire des plateformes fiables',
    },
    {
      name: 'Noah Benali',
      role: 'Designer produit',
      topic: 'Créer des expériences utiles',
    },
    {
      name: 'Camille Rousseau',
      role: 'Chercheuse en IA',
      topic: 'Imaginer les outils de demain',
    },
    {
      name: 'Yanis Fontaine',
      role: 'Développeur full-stack',
      topic: 'Du prototype à la production',
    },
  ]);

  private shuffle(speakers: Speaker[]): Speaker[] {
    const shuffled = [...speakers];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }

    return shuffled;
  }
}
