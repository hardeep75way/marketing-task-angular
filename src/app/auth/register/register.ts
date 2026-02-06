import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between px-2">
        <h2 class="text-2xl font-bold text-gray-800">Create Account</h2>
        <div class="flex space-x-2">
          <div class="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
          <div class="w-2.5 h-2.5 rounded-full" 
               [class.bg-blue-600]="(router.url === '/auth/register/account')" 
               [class.bg-gray-200]="(router.url !== '/auth/register/account')"></div>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <router-outlet></router-outlet>
      </div>

      <p class="text-center text-sm text-gray-500">
        Already have an account? 
        <a routerLink="/auth/login" class="text-blue-600 hover:text-blue-700 font-medium hover:underline">Sign in</a>
      </p>
    </div>
  `
})
export class RegisterComponent {
  public router = inject(Router);
}
