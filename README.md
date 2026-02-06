# Angular Auth + API Pipeline Dashboard

Practice application showcasing authentication flows and a multi-stage API dependency pipeline dashboard. Built with Angular and RxJS, styled with Tailwind CSS.

## Features

### Authentication
- **Login**: Reactive form with basic validation.
- **Registration**: Two-step flow (Personal → Account) with state persistence via `RegisterStateService` (Signals).
- **Validation**: Required fields, email format, password length, 18+ age gate, password match.

### API Pipeline Dashboard
- **Stage 1 (API-1)**: Decision endpoint determines whether API-2 or API-3 is called.
- **Stage 2 (API-2)**: 3s timeout with cached fallback.
- **Stage 3 (API-3)**: Retry with exponential backoff.
- **Progress UI**: Step-by-step status visibility with clear, minimal visual hierarchy.

## Tech Stack

- **Framework**: Angular 21
- **State**: Angular Signals + RxJS
- **Styling**: Tailwind CSS v4
- **Forms**: Reactive Forms

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the dev server:
   ```bash
   npm start
   ```

3. Open `http://localhost:4200/`.

## Scripts

- `npm start` — run dev server
- `npm run build` — build for production
- `npm run test` — run unit tests

## Project Structure

```
src/app/
├── auth/
│   ├── login/
│   └── register/
│       ├── step-personal/
│       ├── step-account/
│       └── validators/
├── features/
│   └── dashboard/
│       ├── components/
│       ├── models/
│       ├── pipes/
│       └── services/
├── services/
│   └── registe-state.service.ts
└── app.routes.ts
```
