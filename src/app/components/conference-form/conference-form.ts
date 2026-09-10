import { Component, computed, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-conference-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm {
  categories: string[] = ['Web', 'Artificial Intelligence', 'Cloud', 'Security', 'Mobile'];

  conferenceForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(5)]),

    description: new FormControl('', [Validators.required, Validators.minLength(20)]),

    category: new FormControl('', [Validators.required]),

    location: new FormControl('', [Validators.required]),

    date: new FormControl('', [Validators.required]),

    maxParticipants: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
  });

  titleValue = signal('');

  titleLength = computed(() => this.titleValue().length);

  onTitleChange(value: string): void {
    this.titleValue.set(value);
  }

  onSubmit(): void {
    if (this.conferenceForm.invalid) {
      this.conferenceForm.markAllAsTouched();
      return;
    }

    console.log(this.conferenceForm.value);
  }
}
