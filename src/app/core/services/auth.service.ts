import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, LoginCredentials, RegisterData } from '../../shared/interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  private user = signal<User | null>(null);

  isLoggedIn = computed(() => this.user() !== null);
  currentUser = computed(() => this.user());

  login(credentials: LoginCredentials): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        this.user.set({ _id: response.userId, username: response.username, email: credentials.email });
      })
    );
  }

  register(data: RegisterData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/register`, data).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        this.user.set({ _id: response.userId, username: response.username, email: data.email });
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.user.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  loadUserFromStorage(): void {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('email');

    if (token && userId && username && email) {
      this.user.set({ _id: userId, username, email });
    }
  }
}
