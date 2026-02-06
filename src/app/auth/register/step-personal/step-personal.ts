import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RegisterStateService } from '../../../services/registe-state.service';

@Component({
  selector: 'app-step-personal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './step-personal.html'
})
export class StepPersonalComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private registerState = inject(RegisterStateService);

  form = this.fb.group({
    fullName: ['', Validators.required],
    age: ['', [Validators.required, Validators.min(18)]]
  });

  constructor() {
    // Restore state if available
    const saved = this.registerState.personalDetails();
    if (saved) {
      this.form.patchValue(saved);
    }
  }

  next() {
    if (this.form.invalid) return;

    this.registerState.setPersonalDetails({
      fullName: this.form.value.fullName!,
      age: this.form.value.age!
    });

    this.router.navigate(['auth/register/account']);
  }
}
