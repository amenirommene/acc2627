// src/app/services/conference.service.ts
import { Injectable } from '@angular/core';
import { Conference } from '../models/Conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 en pratique',
      description: 'Découvrez les nouveautés d\'Angular 21 : composants standalone, signals, routage moderne et bonnes pratiques.',
      category: 'Front-end',
      location: 'Tunis – Salle A',
      date: '2026-11-12',
      maxParticipants: 120,
      nbParticipants: 87,
    },
    {
      id: 2,
      title: 'Signals et réactivité',
      description: 'Comprendre signal(), computed() et effect() pour construire des interfaces réactives sans complexité inutile.',
      category: 'Front-end',
      location: 'Sousse – Amphithéâtre 2',
      date: '2026-11-13',
      maxParticipants: 80,
      nbParticipants: 80,
    },
    {
      id: 3,
      title: 'Architecture front-end modulaire',
      description: 'Lazy loading, découpage par fonctionnalités et organisation d\'un projet Angular qui grandit.',
      category: 'Architecture',
      location: 'En ligne',
      date: '2026-11-20',
      maxParticipants: 200,
      nbParticipants: 134,
    },
    {
      id: 4,
      title: 'API REST sécurisées',
      description: 'Authentification JWT, autorisations et bonnes pratiques de sécurité pour vos API.',
      category: 'Back-end',
      location: 'Sfax – Salle B',
      date: '2026-12-02',
      maxParticipants: 60,
      nbParticipants: 22,
    },
    {
      id: 5,
      title: 'Introduction à l\'IA générative',
      description: 'Panorama des modèles, cas d\'usage concrets et intégration dans une application web.',
      category: 'IA',
      location: 'Tunis – Salle C',
      date: '2026-12-10',
      maxParticipants: 150,
      nbParticipants: 101,
    },
  ];

  getAll(): Conference[] {
    return this.conferences;
  }

    getById(id: number): Conference | undefined {
    return this.conferences.find(c => c.id === id);
  }

}