import { Component, Input, signal } from '@angular/core';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-detail',
  standalone: true,
  templateUrl: './conference-detail.component.html',
  styleUrl: './conference-detail.component.css'
})
export class ConferenceDetailComponent {

  // PROSIT 2 : données sous forme de Signals.
  titre = signal('Découvrir Angular 21');
  intervenant = signal('Ahmed Ben Salah');
  dateEvenement = signal('20 septembre 2026');
  placesDisponibles = signal(3);
  message = signal('');

  // Informations supplémentaires utilisées quand une conférence est sélectionnée.
  description = signal('');
  lieu = signal('');
  estSelectionnee = signal(false);

  // PROSIT 4 : ConferenceDetail reçoit la conférence depuis ConferenceList.
  @Input()
  set conference(value: Conference | null) {
    if (value) {
      this.titre.set(value.title);
      this.dateEvenement.set(value.date);
      this.placesDisponibles.set(value.maxParticipants - value.nbParticipants);
      this.description.set(value.description);
      this.lieu.set(value.place);
      this.estSelectionnee.set(true);
      this.message.set('');
    }
  }

  // PROSIT 2 : récupérer la saisie et modifier le titre immédiatement.
  changerTitre(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.titre.set(input.value);
  }

  // PROSIT 2 : récupérer le clic sur le bouton S'inscrire.
  inscrire(): void {
    if (this.placesDisponibles() > 0) {
      this.placesDisponibles.update(places => places - 1);
      this.message.set('Inscription effectuée avec succès !');
    }
  }
}
