import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  key: string;
}

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarComponent {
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
}
