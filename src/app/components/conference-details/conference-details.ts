import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-conference-details',
  imports: [UpperCasePipe,DatePipe,RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
 conference = input.required<Conference>();
  clicked = output<Conference>();
  f(){
    this.clicked.emit(this.conference());
  }
 
}
