/**
 * Marketing Campaign Model
 */
export interface MarketingCampaign {
    id: string;
    name: string;
    status: 'active' | 'paused' | 'ended';
    impressions: number;
    clicks: number;
    ctr: number; // Click-through rate
}

/**
 * Marketing Metrics Model
 */
export interface MarketingMetrics {
    revenue: number;
    conversions: number;
    roi: number; // Return on Investment
    period: string;
}
