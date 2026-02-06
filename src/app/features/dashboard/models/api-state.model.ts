/**
 * Represents the state of an API call
 * Generic T allows different API responses to use this same state model
 */
export interface ApiState<T = unknown> {
    loading: boolean;
    data: T | null;
    error: string | null;
}

/**
 * Stage names for the multi-stage API flow
 */
export type ApiStage = 'idle' | 'api-1' | 'api-2' | 'api-3' | 'complete';

/**
 * Combined state for the entire dashboard flow
 */
export interface DashboardState {
    stage: ApiStage;
    api1: ApiState<Api1Response>;
    api2: ApiState<Api2Response>;
    api3: ApiState<Api3Response>;
}

/**
 * API-1 Response determines the next step
 */
export interface Api1Response {
    shouldCallApi2: boolean;
    message: string;
    timestamp: Date;
}

/**
 * API-2 Response (with timeout & caching)
 */
export interface Api2Response {
    marketingMetrics: {
        revenue: number;
        conversions: number;
        roi: number;
    };
    source: 'live' | 'cached';
}

/**
 * API-3 Response (with retry logic)
 */
export interface Api3Response {
    campaignData: {
        name: string;
        status: 'active' | 'paused' | 'ended';
        impressions: number;
        clicks: number;
    }[];
    retryCount?: number;
}
