import { Component, inject, OnInit } from '@angular/core';
import { TrainingScheduleService } from '../../services/TrainingSchedule.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-my-training',
  imports: [],
  templateUrl: './my-training.component.html',
  styleUrl: './my-training.component.scss'
})
export class MyTrainingComponent {
  private trainingScheduleService = inject(TrainingScheduleService);
  public trainingSchedules = toSignal(this.trainingScheduleService.getTrainerSchedules(), { initialValue: [] });
  
}
