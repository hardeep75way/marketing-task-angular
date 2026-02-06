import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { StepPersonalComponent } from './auth/register/step-personal/step-personal';
import { StepAccountComponent } from './auth/register/step-account/step-account';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth/login',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        component: AuthComponent,
        children: [
            { path: 'login', component: LoginComponent },
            {
                path: 'register',
                component: RegisterComponent,
                children: [
                    { path: '', redirectTo: 'personal', pathMatch: 'full' },
                    { path: 'personal', component: StepPersonalComponent },
                    { path: 'account', component: StepAccountComponent }
                ]
            }
        ]
    },
    // Dashboard feature route (lazy-loaded)
    {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.dashboardRoutes)
    }
];
