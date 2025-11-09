import { Injectable } from '@angular/core';
import { User } from '../models/User';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { BaseService } from './BaseService.service';

@Injectable({ providedIn: 'root' })
export class UserService extends BaseService {
  private readonly apiUrl = 'http://localhost:8080/api/users';
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();

  public getUsers(): void {
    this.http.get<User[]>(this.apiUrl, { headers: this.getAuthHeaders() })
      .subscribe(users => this.usersSubject.next(users));
  }

  public deleteUser(email: string): Observable<void> {
    const url = `${this.apiUrl}/${encodeURIComponent(email)}`;
    return this.http.delete<void>(url, { headers: this.getAuthHeaders() }).pipe(
      tap(() => this.getUsers())
    );
  }
}