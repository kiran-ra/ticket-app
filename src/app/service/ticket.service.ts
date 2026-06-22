import { Injectable, signal } from "@angular/core";
import { Ticket } from "../model/ticket.model";

@Injectable({
    providedIn:'root'
})
export class TicketService {

    tickets = signal<Ticket[]>(this.loadTickets());

    private loadTickets(): Ticket[] {
        const data = localStorage.getItem('tickets');
        return data ? JSON.parse(data) : [];
    }

    saveTicket(ticket: Ticket) {
        const updated = [...this.tickets(), ticket];
        this.tickets.set(updated);
        localStorage.setItem('tickets', JSON.stringify(updated));
    }

    deleteTicketBySeat(seatNo: number) {
        // 1. Keep only the tickets that do NOT match this seat number
        const updated = this.tickets().filter(ticket => ticket.seatNo !== seatNo);
        // 2. Update the signal state
        this.tickets.set(updated);
        // 3. Save the new array to local storage
        localStorage.setItem('tickets', JSON.stringify(updated));
    }

    deleteTickets() {
        this.tickets.set([]);
        localStorage.removeItem('tickets');
    }
}