import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Conference } from '../../models/conference';
import { Router } from '@angular/router';

@Component({
  selector: 'app-conference-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm {
  
  private router = inject(Router);
  //private confs = inject(ConferenceService);
  private fb=inject(FormBuilder)
  myForm : FormGroup = new FormGroup({
  title : new FormControl('', [Validators.required, Validators.minLength(10)]),
  description: new FormControl('',Validators.required),
  lieu : new FormControl(),
  date : new FormControl(),
  nbmax : new FormControl()

  })
  myForm2 : FormGroup = this.fb.group({
  title : ['', [Validators.required, Validators.minLength(10)]],
  description: ['',Validators.required],
  lieu : [],
  date : [],
  nbmax : []
  })
  
formStatus=toSignal(this.myForm.statusChanges, {initialValue:this.myForm.status});
formValue=toSignal(this.myForm.valueChanges, {initialValue:this.myForm.status});
get Title(){
    return this.myForm.get('title');
  }
  get Description(){
    return this.myForm.get('description');
  }

  OnSubmit(){
    const confData = computed<Conference>(()=>{return{
      id:0,
      title:this.formValue().title,
      description:this.formValue().description,
      date:this.formValue().date ?? '',
      location:this.formValue().place ?? '',
      maxParticipants:this.formValue().nbmax ?? 0,
      nbParticipants:0
    }})
   //this.confs.addConferences(confData()).subscribe(()=>{this.router.navigate(['conferences'])
   };
  
}
