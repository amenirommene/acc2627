import { Component, computed, inject } from '@angular/core';
import { Reservation } from '../../services/reservation';

@Component({
  selector: 'app-navbar',
  imports:[],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  reservationService = inject(Reservation);
 
reservedCount = computed(
() => this.reservationService.reservations().length
);

upcomingCount = computed(() =>
this.reservationService.conferences()
.filter(c => new Date(c.date) > new Date())
.length
);
}
