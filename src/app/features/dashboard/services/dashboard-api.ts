import { Injectable, inject } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';
import { ApiBase } from '../../../core/services/api-base';
import { Api1Response, Api2Response, Api3Response } from '../models/api-state.model';

/**
 * Dashboard API Service
 * Handles all HTTP calls for the dashboard feature
 * Each API simulates real-world behavior with different response patterns
 */
@Injectable({
  providedIn: 'root',
})
export class DashboardApi extends ApiBase {

  /**
   * API-1: Decision Point
   * Always called first, determines which subsequent API to call
   * Returns decision flag and metadata
   */
  getApi1(): Observable<Api1Response> {
    // Using a real endpoint but mapping to our interface
    return this.http.get<{ userId: number; id: number; title: string }>(`${this.baseUrl}/posts/1`).pipe(
      map((response) => {
        // Truly random decision for demonstration purposes
        const shouldCallApi2 = Math.random() > 0.5;

        return {
          shouldCallApi2,
          message: shouldCallApi2
            ? 'Route to Marketing Metrics (API-2)'
            : 'Route to Campaign Data (API-3)',
          timestamp: new Date(),
        };
      })
    );
  }

  /**
   * API-2: Marketing Metrics with Timeout Risk
   * This endpoint is prone to timeout (for demo: artificially delayed)
   * On timeout, orchestrator should fallback to cached data
   */
  getApi2(): Observable<Api2Response> {
    // Simulate slow response (will trigger timeout in orchestrator)
    const shouldTimeout = Math.random() > 0.5;
    const delayTime = shouldTimeout ? 4000 : 1000; // 4s = timeout, 1s = success

    return this.http.get<{ userId: number; id: number }>(`${this.baseUrl}/posts/2`).pipe(
      delay(delayTime),
      map((response) => ({
        marketingMetrics: {
          revenue: response.id * 10000,
          conversions: response.userId * 50,
          roi: 2.5 + (response.id * 0.1),
        },
        source: 'live' as const,
      }))
    );
  }

  /**
   * API-3: Campaign Data with Retry Logic
   * This endpoint may fail and requires retry with exponential backoff
   */
  getApi3(): Observable<Api3Response> {
    // Simulate random failures (50% chance)
    const shouldFail = Math.random() > 0.5;

    if (shouldFail) {
      // Return error Observable for retry testing
      return new Observable<Api3Response>((subscriber) => {
        subscriber.error(new Error('API-3 failed: Network unavailable'));
      });
    }

    return this.http.get<Array<{ userId: number; id: number; title: string }>>(`${this.baseUrl}/posts?_limit=3`).pipe(
      map((posts) => ({
        campaignData: posts.map((post, index) => ({
          name: `Campaign ${post.id}`,
          status: (['active', 'paused', 'ended'] as const)[index % 3],
          impressions: post.userId * 1000,
          clicks: post.id * 50,
        })),
      }))
    );
  }
}
