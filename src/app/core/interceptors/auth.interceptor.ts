import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Attaches the stored Bearer token to every outgoing API request (except the
 * login call, which has no token yet) and centralises 401 handling: any
 * Unauthorized response clears the session and redirects to the sign-in page,
 * so individual components don't have to repeat that logic.
 */
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService, private router: Router) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const token = this.auth.getToken();
    const isAuthRequest =
      req.url.includes('/account/login') ||
      req.url.includes('/account/logout');

    if (token && !isAuthRequest) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }

    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        // Don't redirect on a failed login attempt — that's a credential error
        // the sign-in form surfaces itself, not an expired session.
        if (error.status === 401 && !isAuthRequest) {
          this.auth.logout().subscribe(() =>
            this.router.navigate(['/login'])
          );
        }
        return throwError(() => error);
      })
    );
  }
}
