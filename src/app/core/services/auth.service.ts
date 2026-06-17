import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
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

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private setToken(token: string): void {
    // The endpoint returns the JWT as a quoted string; strip surrounding quotes.
    localStorage.setItem(TOKEN_KEY, token.replace(/^"|"$/g, ''));
  }
}
