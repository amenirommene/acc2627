// src/app/conferences/conference-list/conference-list.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [RouterLink],
  templateUrl: './conference-list.html',
  styleUrl:'./conference-list.css',
})
export class ConferenceList {
  private service = inject(ConferenceService);
  conferences =signal(this.service.getAll()) ;
}