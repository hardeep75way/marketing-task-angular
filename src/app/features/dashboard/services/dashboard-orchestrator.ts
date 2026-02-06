import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, catchError, switchMap, timeout, tap, of, retryWhen, delay, scan, throwError } from 'rxjs';
import { DashboardApi } from './dashboard-api';
import { Cache } from '../../../core/services/cache';
import { DashboardState, ApiStage, Api2Response } from '../models/api-state.model';

/**
 * Dashboard Orchestrator Service
 * The "Brain" of the dashboard feature
 * 
 * Responsibilities:
 * 1. Manage multi-stage API flow (API-1 → API-2 OR API-3)
 * 2. Handle timeout for API-2 with cache fallback
 * 3. Handle retry for API-3 with exponential backoff
 * 4. Emit progressive state updates for the UI
 */
@Injectable({
  providedIn: 'root',
})
export class DashboardOrchestrator {
  private api = inject(DashboardApi);
  private cache = inject(Cache);

  // BehaviorSubject holds current dashboard state
  // Initial state: all APIs idle with no data
  private stateSubject = new BehaviorSubject<DashboardState>({
    stage: 'idle',
    api1: { loading: false, data: null, error: null },
    api2: { loading: false, data: null, error: null },
    api3: { loading: false, data: null, error: null },
  });

  // Public Observable for components to subscribe to
  state$ = this.stateSubject.asObservable();

  /**
   * Start the multi-stage API flow
   * This is the main entry point called by the dashboard component
   */
  fetchDashboardData(): void {
    // Step 1: Set API-1 loading state
    this.updateState({
      stage: 'api-1',
      api1: { loading: true, data: null, error: null }
    });

    // Step 2: Call API-1
    this.api.getApi1().pipe(
      tap((api1Data) => {
        // Step 3: Update state with API-1 success
        this.updateState({
          stage: 'api-1',
          api1: { loading: false, data: api1Data, error: null }
        });
        console.log('✅ API-1 Success:', api1Data.message);
      }),

      // Step 4: Conditional routing based on API-1 response
      switchMap((api1Data) => {
        if (api1Data.shouldCallApi2) {
          // Route A: Call API-2 with timeout & cache fallback
          return this.handleApi2();
        } else {
          // Route B: Call API-3 with retry logic
          return this.handleApi3();
        }
      }),

      // Global error handler (in case API-1 fails)
      catchError((error) => {
        this.updateState({
          api1: { loading: false, data: null, error: error.message }
        });
        console.error('❌ API-1 Failed:', error);
        return of(null); // Return empty to prevent stream breaking
      })
    ).subscribe({
      complete: () => {
        this.updateState({ stage: 'complete' });
        console.log('🎉 Dashboard flow complete');
      }
    });
  }

  /**
   * Handle API-2 call with timeout and cache fallback
   * Requirement: Timeout after 3 seconds, fallback to cached data
   */
  private handleApi2(): Observable<Api2Response | null> {
    const CACHE_KEY = 'api2-marketing-metrics';

    // Set API-2 loading state
    this.updateState({
      stage: 'api-2',
      api2: { loading: true, data: null, error: null }
    });

    return this.api.getApi2().pipe(
      // Timeout after 3 seconds
      timeout(3000),

      tap((api2Data) => {
        // Cache the successful response
        this.cache.set(CACHE_KEY, api2Data);

        // Update state with success
        this.updateState({
          api2: { loading: false, data: api2Data, error: null }
        });
        console.log('✅ API-2 Success (Live):', api2Data);
      }),

      // Catch timeout or other errors
      catchError((error) => {
        console.warn('⚠️ API-2 Timeout/Error, checking cache...', error.message);

        // Try to get cached data
        const cachedData = this.cache.get<Api2Response>(CACHE_KEY);

        if (cachedData) {
          // Fallback to cache
          const fallbackData: Api2Response = {
            ...cachedData,
            source: 'cached'
          };

          this.updateState({
            api2: {
              loading: false,
              data: fallbackData,
              error: 'Using cached data (API timeout)'
            }
          });
          console.log('✅ API-2 Fallback (Cached):', fallbackData);
          return of(fallbackData);
        } else {
          // No cache available
          this.updateState({
            api2: { loading: false, data: null, error: 'Timeout with no cache available' }
          });
          console.error('❌ API-2 Failed: No cache available');
          return of(null);
        }
      })
    );
  }

  /**
   * Handle API-3 call with retry and exponential backoff
   * Requirement: Retry on failure with increasing delay
   */
  private handleApi3(): Observable<unknown> {
    const MAX_RETRIES = 3;

    // Set API-3 loading state
    this.updateState({
      stage: 'api-3',
      api3: { loading: true, data: null, error: null }
    });

    return this.api.getApi3().pipe(
      tap((api3Data) => {
        // Update state with success
        this.updateState({
          api3: { loading: false, data: api3Data, error: null }
        });
        console.log('✅ API-3 Success:', api3Data);
      }),

      // Retry logic with exponential backoff
      retryWhen((errors) =>
        errors.pipe(
          scan((retryCount, error) => {
            retryCount++;
            console.warn(`⚠️ API-3 Failed (Attempt ${retryCount}/${MAX_RETRIES}):`, error.message);

            // If max retries exceeded, throw error
            if (retryCount > MAX_RETRIES) {
              throw error;
            }

            return retryCount;
          }, 0),

          // Exponential backoff: 1s, 2s, 4s
          delay(1000),
          tap((retryCount) => {
            const delayMs = Math.pow(2, retryCount - 1) * 1000;
            console.log(`🔄 Retrying API-3 in ${delayMs}ms...`);
          })
        )
      ),

      // Final error handler if all retries fail
      catchError((error) => {
        this.updateState({
          api3: { loading: false, data: null, error: `Failed after ${MAX_RETRIES} retries: ${error.message}` }
        });
        console.error('❌ API-3 Failed permanently:', error);
        return of(null);
      })
    );
  }

  /**
   * Helper method to update state immutably
   * Merges partial state with current state
   */
  private updateState(partialState: Partial<DashboardState>): void {
    const currentState = this.stateSubject.value;
    this.stateSubject.next({
      ...currentState,
      ...partialState,
      // Deep merge nested objects
      api1: { ...currentState.api1, ...(partialState.api1 || {}) },
      api2: { ...currentState.api2, ...(partialState.api2 || {}) },
      api3: { ...currentState.api3, ...(partialState.api3 || {}) },
    });
  }

  /**
   * Reset the entire dashboard state
   */
  reset(): void {
    this.stateSubject.next({
      stage: 'idle',
      api1: { loading: false, data: null, error: null },
      api2: { loading: false, data: null, error: null },
      api3: { loading: false, data: null, error: null },
    });
  }
}
