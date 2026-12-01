import { Component,input } from '@angular/core';

@Component({
  selector: 'app-inscription-conference',
  imports: [],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {

id = input.required<number>();
title = input.required<string>();


}
