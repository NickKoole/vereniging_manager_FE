import { Component, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TrainingScheduleService } from '../../services/TrainingSchedule.service';

@Component({
  selector: 'app-my-timetable',
  imports: [],
  templateUrl: './my-timetable.component.html',
  styleUrls: ['./my-timetable.component.scss']
})
export class MyTimetableComponent {
  private trainingScheduleService = inject(TrainingScheduleService);
  public trainingSchedules = toSignal(this.trainingScheduleService.getTraineeSchedules(), { initialValue: [] });

}
