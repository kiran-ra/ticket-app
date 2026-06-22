import { Routes } from '@angular/router';
import { TicketBookingComponent } from './components/ticket-booking';
import { ReportComponent } from './components/ticket-report';

export const routes: Routes = [
    {path: '', component: TicketBookingComponent},
    {path: 'report', component: ReportComponent},
];
