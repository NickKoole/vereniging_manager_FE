export interface TimeSlot {
    id: number;
    date: string;
    time: string;
    duration: string;
    court: string;
    isCancelled: boolean;
    cancellationReason: string | null;
}