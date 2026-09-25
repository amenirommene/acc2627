import { Component, inject, signal } from '@angular/core';
import { Conference } from '../../models/conference';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Reservation } from '../../services/reservation';

@Component({
  selector: 'app-conference-list',
  imports: [UpperCasePipe, DatePipe, CommonModule, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  // PROSIT 3 : la liste des conférences est définie dans ConferenceList.
 placesRestantes(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }
    // Les anciennes conférences ne s'affichent pas.
  get conferencesAVenir(): Conference[] {
    const aujourdHui = new Date().toISOString().split('T')[0];
    return this.conferences().filter(conference => conference.date >= aujourdHui);
  }
   // Vert : au moins 10 places, orange : moins de 10, rouge : aucune place.
  couleurBouton(conference: Conference): string {
    const places = this.placesRestantes(conference);

    if (places === 0) {
      return 'rouge';
    }

    if (places < 10) {
      return 'orange';
    }

    return 'vert';
  }
  today = new Date().toISOString().split('T')[0];
 conferences = signal<Conference[]> ([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Découvrir les nouveautés d’Angular 21.',
      date: '2026-10-15',
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 25
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: '2026-10-30',
      place: 'Ariana',
      maxParticipants: 20,
      nbParticipants: 14
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Conférence sur le développement web moderne.',
      date: '2026-11-20',
      place: 'Sousse',
      maxParticipants: 30,
      nbParticipants: 30
    },  
    {id: 4,
      title: 'Ancienne Conference',
      description: 'Cette conférence est ancienne et ne doit pas être affichée.',
      date: '2026-08-15',
      place: 'Tunis',
      maxParticipants: 40,
      nbParticipants: 20
    }
  ]);
     // PROSIT 4 : conférence choisie dans la liste.
  conferenceSelectionnee: Conference | null = null;
 // PROSIT 4 : un clic transmet la conférence au composant ConferenceDetail.
  choisirConference(conference: Conference): void {
    this.conferenceSelectionnee = conference;
  }
    

//chapitre 3
reservationService = inject(Reservation);
 
reserve(conf: Conference) {
this.reservationService.reserve(conf);
}


  
  
  
}
