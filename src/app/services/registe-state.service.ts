import { Injectable, signal } from '@angular/core';

export interface PersonalDetails {
  fullName: string;
  age: string;
}

export interface AccountDetails {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegisterStateService {
  personalDetails = signal<PersonalDetails | null>(null);
  accountDetails = signal<AccountDetails | null>(null);

  setPersonalDetails(details: PersonalDetails) {
    this.personalDetails.set(details);
  }

  setAccountDetails(details: AccountDetails) {
    this.accountDetails.set(details);
  }

  getCombinedData() {
    return {
      ...this.personalDetails(),
      ...this.accountDetails()
    };
  }

  clear() {
    this.personalDetails.set(null);
    this.accountDetails.set(null);
  }
}
