import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../validators/password-match.validator';
import { Router } from '@angular/router';
import { RegisterStateService } from '../../../services/registe-state.service';

@Component({
  selector: 'app-step-account',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './step-account.html'
})
export class StepAccountComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private registerState = inject(RegisterStateService);

  form = this.fb.group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['']
    },
    { validators: passwordMatchValidator }
  );

  constructor() {

    const saved = this.registerState.accountDetails();
    if (saved) {
      this.form.patchValue(saved);
    }
  }

  back() {
    this.router.navigate(['auth/register/personal']);
  }

  submit() {
    if (this.form.invalid) return;

    this.registerState.setAccountDetails({
      email: this.form.value.email!,
      password: this.form.value.password!
    });

    const fullRegistrationData = this.registerState.getCombinedData();
    console.log('FINAL REGISTRATION PAYLOAD UI:', fullRegistrationData);

    alert('Registration Successful! Check console for payload.');
    this.router.navigate(['auth/login']);
    this.registerState.clear();
  }
}
