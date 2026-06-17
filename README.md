# AEM Enersol — Angular Interview Test

A two-module dashboard application built with **Angular 14**, consuming the AEM Enersol demo API. It implements a **Sign In** module (JWT authentication) and a protected **Dashboard** module (donut chart, bar chart, and a users table).

## Tech stack

- [Angular 14](https://angular.io/) + Angular CLI 14
- [Bootstrap 5](https://getbootstrap.com/) (reboot) + custom Sass
- [@swimlane/ngx-charts](https://swimlane.github.io/ngx-charts/) (D3-based) for data visualisation
- NPM for package management
- Git for version control

## Features

- **Sign In**
  - Reactive form with validation (required + email format, min password length)
  - Submit disabled while the form is invalid or a request is in flight
  - Friendly error message on invalid credentials
  - On success, stores the returned **Bearer token** and routes to the dashboard
- **Auth plumbing**
  - `AuthInterceptor` automatically attaches `Authorization: Bearer <token>` to every API call (except login)
  - `AuthGuard` protects the `/dashboard` route — unauthenticated users are redirected to `/login`
  - A `401` from the dashboard API forces logout and redirect back to sign in
- **Dashboard**
  - Donut chart (`chartDonut`), vertical bar chart (`chartBar`), and a users table (`tableUsers`)
  - Logout button clears the token

## API

| Action | Method & Endpoint |
| --- | --- |
| Login | `POST http://test-demo.aemenersol.com/api/account/login` |
| Dashboard data | `GET http://test-demo.aemenersol.com/api/dashboard` |

Login request body:

```json
{ "username": "user@aemenersol.com", "password": "Test@123" }
```

The base URL is configured in `src/environments/environment.ts`.

## Test credentials

- **Email:** `user@aemenersol.com`
- **Password:** `Test@123`

## Getting started

```bash
# install dependencies
npm install

# run the dev server (http://localhost:4200)
npm start

# production build (outputs to dist/)
npm run build
```

## Project structure

```
src/app/
├── core/
│   ├── guards/         # AuthGuard — protects routes
│   ├── interceptors/   # AuthInterceptor — attaches Bearer token
│   ├── models/         # DashboardData / ChartItem / TableUser interfaces
│   └── services/       # AuthService, DashboardService
├── features/
│   ├── sign-in/        # Sign In module (login form)
│   └── dashboard/      # Dashboard module (charts + table)
├── app-routing.module.ts
└── app.module.ts
```

## Notes

The design mockups (`signin.png` / `dashboard.png`) referenced in the original brief were not provided with the test, so the UI follows the AEM Enersol brand colour scheme (deep blue palette) with a clean, responsive layout.
