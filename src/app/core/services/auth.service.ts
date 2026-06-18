import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  username: string;
  password: string;
}

const TOKEN_KEY = 'aem_auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  /**
   * Authenticates the user against the login endpoint.
   * On success the API responds with a raw Bearer token string, which we persist.
   */
  login(credentials: LoginRequest): Observable<string> {
    return this.http
      .post(`${environment.apiBaseUrl}/account/login`, credentials, {
        responseType: 'text'
      })
      .pipe(tap((token) => this.setToken(token)));
  }

  /**
   * Clears local credentials and best-effort invalidates the server-side
   * session. Returns an observable so callers can await the round-trip before
   * navigating away.
   *
   * NOTE: the demo API exposes no logout endpoint, so the server call will 404;
   * we swallow any error and always clear the local token. The structure shows
   * where server-side token revocation belongs once the endpoint exists.
   */
  logout(): Observable<unknown> {
    this.clearToken();
    return this.http
      .post(`${environment.apiBaseUrl}/account/logout`, null)
      .pipe(catchError(() => of(null)));
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /** True only when a token exists and its JWT `exp` claim is still in the future. */
  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }

  private setToken(token: string): void {
    // The endpoint returns the JWT as a quoted string; strip surrounding quotes.
    localStorage.setItem(TOKEN_KEY, token.replace(/^"|"$/g, ''));
  }

  private clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  /**
   * Decodes a JWT payload and checks its `exp` (seconds since epoch).
   * A malformed token or one with no `exp` is treated as expired so we fail safe.
   */
  private isTokenExpired(token: string): boolean {
    const exp = this.getTokenExpiry(token);
    if (exp === null) {
      return true;
    }
    return Date.now() >= exp * 1000;
  }

  private getTokenExpiry(token: string): number | null {
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }
    try {
      const payload = JSON.parse(this.base64UrlDecode(parts[1]));
      return typeof payload.exp === 'number' ? payload.exp : null;
    } catch {
      return null;
    }
  }

  private base64UrlDecode(segment: string): string {
    const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      '='
    );
    return atob(padded);
  }
}
