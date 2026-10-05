import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { ConferenceService } from '../../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-conferencedetails',
  imports: [RouterLink],
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css',
})
export class Conferencedetails {private service = inject(ConferenceService);
 
  // Même nom que le paramètre de route ":id" (grâce à withComponentInputBinding)
  // numberAttribute convertit la chaîne de l'URL ("2") en nombre (2)
  id = input.required({ transform: numberAttribute });
 
  // Se recalcule automatiquement si l'id change
  conference = computed(() => this.service.getById(this.id()));
}
 