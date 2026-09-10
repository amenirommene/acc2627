import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface Conference {
  title: string;
  location: string;
  date: string;
  category: string;
}

interface Speaker {
  name: string;
  role: string;
  topic: string;
}

interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  key: string;
}

@Component({
  selector: 'app-acceuil',
  templateUrl: './acceuil.html',
  styleUrl: './acceuil.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcceuilComponent {
  protected readonly query = signal('');
  protected readonly conferences = this.shuffle<Conference>([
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

  protected readonly speakers = this.shuffle<Speaker>([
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

  private readonly today = this.startOfDay(new Date());
  protected readonly displayedMonth = signal(
    new Date(this.today.getFullYear(), this.today.getMonth(), 1),
  );
  protected readonly selectedDate = signal(this.today);

  protected readonly monthLabel = computed(() =>
    new Intl.DateTimeFormat('fr-FR', {
      month: 'long',
      year: 'numeric',
    }).format(this.displayedMonth()),
  );

  protected readonly calendarDays = computed(() => {
    const month = this.displayedMonth();
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const firstCellOffset = (firstDay.getDay() + 6) % 7;

    return Array.from({ length: 42 }, (_, index): CalendarDay => {
      const date = new Date(month.getFullYear(), month.getMonth(), index - firstCellOffset + 1);

      return {
        date,
        dayNumber: date.getDate(),
        isCurrentMonth: date.getMonth() === month.getMonth(),
        isToday: this.isSameDay(date, this.today),
        key: this.dateKey(date),
      };
    });
  });

  protected updateQuery(value: string): void {
    this.query.set(value);
  }

  protected previousMonth(): void {
    this.changeMonth(-1);
  }

  protected nextMonth(): void {
    this.changeMonth(1);
  }

  protected goToToday(): void {
    this.displayedMonth.set(new Date(this.today.getFullYear(), this.today.getMonth(), 1));
    this.selectedDate.set(this.today);
  }

  protected selectDate(day: CalendarDay): void {
    this.selectedDate.set(day.date);

    if (!day.isCurrentMonth) {
      this.displayedMonth.set(new Date(day.date.getFullYear(), day.date.getMonth(), 1));
    }
  }

  protected isSelected(day: CalendarDay): boolean {
    return this.isSameDay(day.date, this.selectedDate());
  }

  protected dayLabel(day: CalendarDay): string {
    return new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(day.date);
  }

  private changeMonth(offset: number): void {
    const month = this.displayedMonth();
    this.displayedMonth.set(new Date(month.getFullYear(), month.getMonth() + offset, 1));
  }

  private startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private isSameDay(first: Date, second: Date): boolean {
    return (
      first.getFullYear() === second.getFullYear() &&
      first.getMonth() === second.getMonth() &&
      first.getDate() === second.getDate()
    );
  }

  private dateKey(date: Date): string {
    return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  }

  private shuffle<T>(items: T[]): T[] {
    const shuffled = [...items];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }

    return shuffled;
  }
}
