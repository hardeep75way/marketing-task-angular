import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="max-w-md mx-auto mt-10">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AuthComponent { }
