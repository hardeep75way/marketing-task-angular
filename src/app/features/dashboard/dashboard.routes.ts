import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';

/**
 * Dashboard feature routes
 * Lazy-loadable route configuration
 */
export const dashboardRoutes: Routes = [
    {
        path: '',
        component: Dashboard,
    },
];
