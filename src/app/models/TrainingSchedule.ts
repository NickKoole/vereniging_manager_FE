import { TimeSlot } from "./TimeSlot";
import { User } from "./User";

export interface TrainingSchedule {
    id: number;
    startDate: string;
    endDate: string;
    trainer: User;
    trainees: User[];
    timeSlots: TimeSlot[];
}