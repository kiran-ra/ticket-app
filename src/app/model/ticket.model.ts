import {signal} from '@angular/core'
export interface Ticket {
    seatNo: number;
    onboarding: string;
    deboarding: string;
    passengerType: string;
    generatedTime: string;
    ticketNumber: number;
    standCount: number;
    seats: number[];
}