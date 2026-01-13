import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface LoginRequest {
  userName: string;
  password: string;
}

export interface LoginResponse {
  type: string;
  token: string;
  userName: string;
  role: string;
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private url = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.url}/login`, request);
  }

  saveToken(token: string): void {
    localStorage.setItem('finanzapp_token', token);
  }

  saveUserInfo(userName: string, role: string): void {
    localStorage.setItem('finanzapp_user', userName);
    localStorage.setItem('finanzapp_role', role);
  }

  getToken(): string | null {
    return localStorage.getItem('finanzapp_token');
  }

  getUserName(): string | null {
    return localStorage.getItem('finanzapp_user');
  }

  getRole(): string | null {
    return localStorage.getItem('finanzapp_role');
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  logout(): void {
    localStorage.removeItem('finanzapp_token');
    localStorage.removeItem('finanzapp_user');
    localStorage.removeItem('finanzapp_role');
  }

  hasRole(role: string): boolean {
    const userRole = localStorage.getItem('finanzapp_role');
    return userRole === role;
  }

  hasAnyRole(roles: string[]): boolean {
    const userRole = localStorage.getItem('finanzapp_role');
    return userRole !== null && roles.includes(userRole);
  }
}
