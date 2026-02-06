import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

/**
 * Base service for HTTP operations
 * Provides common configuration and HttpClient access
 */
@Injectable({
  providedIn: 'root',
})
export class ApiBase {
  protected http = inject(HttpClient);

  /**
   * Base URL for API calls
   * In production, this would come from environment config
   */
  protected readonly baseUrl = 'https://jsonplaceholder.typicode.com';
}
