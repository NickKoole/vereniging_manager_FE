import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from './AuthService.service';

@Injectable({ providedIn: 'root' })
export abstract class BaseService {
  protected http = inject(HttpClient);
  protected authService = inject(AuthService);

  protected getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
}