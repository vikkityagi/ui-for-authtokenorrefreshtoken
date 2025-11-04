import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080';

  constructor(private httpClient: HttpClient) { }

  register(username: string, password: string) {
    return this.httpClient.post(`${this.baseUrl}/auth/register`, { username, password });
  }

  login(username: string, password: string) {
    return this.httpClient.post(`${this.baseUrl}/auth/login`, { username, password });
  }

  refreshToken(token: string) {
    return this.httpClient.post(`${this.baseUrl}/auth/refresh`, { token });
  }

  getProfile() {
    const token = localStorage.getItem('accessToken');

    const headers = {
      Authorization: `Bearer ${token}`
    };

    return this.httpClient.get(`${this.baseUrl}/auth/profile`, { headers });
  }
}
