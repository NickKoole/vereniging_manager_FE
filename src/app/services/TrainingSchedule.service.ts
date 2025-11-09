import { Injectable } from '@angular/core';
import { TrainingSchedule } from '../models/TrainingSchedule';
import { BehaviorSubject, Observable } from 'rxjs';
import { BaseService } from './BaseService.service';

@Injectable({ providedIn: 'root' })
export class TrainingScheduleService extends BaseService {
  private readonly apiUrl = 'http://localhost:8080/api/training-schedules';

  public getTrainingSchedules(): Observable<TrainingSchedule[]> {
    return this.http.get<TrainingSchedule[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  public getTraineeSchedules(): Observable<TrainingSchedule[]> {
    return this.http.get<TrainingSchedule[]>(`${this.apiUrl}/trainee`, { headers: this.getAuthHeaders() });
  }

  public getTrainerSchedules(): Observable<TrainingSchedule[]> {
    return this.http.get<TrainingSchedule[]>(`${this.apiUrl}/trainer`, { headers: this.getAuthHeaders() });
  }
}