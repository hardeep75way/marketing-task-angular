import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardOrchestrator } from '../../services/dashboard-orchestrator';
import { SafeJsonPipe } from '../../../../shared/utils/safe-json-pipe';

/*
ANALYSIS:
1. Color scheme: Heavy gradient background and saturated accents made the UI feel generic and overly decorative.
2. Layout problems: Centered header + stacked cards created a “landing page” feel instead of a data dashboard.
3. Typography: Large heading + subtitle pairing with emoji-heavy labels reduced professional tone.
4. Component spacing: Uniform spacing and oversized padding reduced hierarchy; everything looked equally important.
5. Visual hierarchy: Strong shadows, badges, and animations competed for attention.
6. Overall impression: Looked AI-generated due to gradients, rounded cards everywhere, and hover/animation polish.

DESIGN DECISIONS:
- Switched to a neutral palette (slate/gray) with status-only color.
- Replaced shadows with subtle borders for structure.
- Introduced a two-column layout for hierarchy (main flow + quick status).
- Simplified loading states with inline spinners and descriptive text.
- Reduced icon/emoji usage and standardized type scale (sm, base, lg, 2xl).
*/

/**
 * Dashboard Component
 * Container component for the Marketing Dashboard feature
 * 
 * Architecture:
 * - Declarative: Uses async pipe to subscribe to state$
 * - No business logic: Delegates to DashboardOrchestrator
 * - Progressive UI: Shows each API stage as it completes
 */
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, SafeJsonPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private orchestrator = inject(DashboardOrchestrator);

  // Expose state as public Observable for template
  state$ = this.orchestrator.state$;

  ngOnInit(): void {
    // Trigger the multi-stage API flow on component initialization
    this.fetchData();
  }

  /**
   * Trigger dashboard data fetch
   */
  fetchData(): void {
    this.orchestrator.fetchDashboardData();
  }

  /**
   * Reset and refetch data
   */
  refresh(): void {
    this.orchestrator.reset();
    this.fetchData();
  }
}
