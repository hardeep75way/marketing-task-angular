import { Component, input } from '@angular/core';

/**
 * Reusable loading indicator component
 * Uses Angular 20+ input() signal function
 */
@Component({
  selector: 'app-loading-indicator',
  imports: [],
  templateUrl: './loading-indicator.html',
  styleUrl: './loading-indicator.css',
})
export class LoadingIndicator {
  // Modern Angular 20+ signal-based input
  message = input<string>('Loading...');
}
