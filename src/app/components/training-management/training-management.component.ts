import { Component, inject, Input, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TrainingScheduleService } from '../../services/TrainingSchedule.service';
import { User } from '../../models/User';

@Component({
  selector: 'app-training-management',
  imports: [],
  templateUrl: './training-management.component.html',
  styleUrls: ['./training-management.component.scss']
})
export class TrainingManagementComponent {
  private trainingScheduleService = inject(TrainingScheduleService);
  public trainingSchedules = toSignal(this.trainingScheduleService.getTrainingSchedules(), { initialValue: [] });

  public getTrainees(trainingScheduleId: number): User[] {
    const schedule = this.trainingSchedules().find(schedule => schedule.id === trainingScheduleId);
    if (schedule && schedule.trainees) {
      return schedule.trainees;
    }
    return [];
  }

  public getTrainer(trainingScheduleId: number): User | null {
    const schedule = this.trainingSchedules().find(schedule => schedule.id === trainingScheduleId);
    if (schedule && schedule.trainer) {
      return schedule.trainer;
    }
    return null;
  }
}
