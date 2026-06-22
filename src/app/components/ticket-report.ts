import { Component} from "@angular/core";
import { Ticket } from "../model/ticket.model";
import { TicketService } from "../service/ticket.service";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
    selector:'app-ticket-report',
    standalone: true,
    imports:[CommonModule, RouterLink],
    templateUrl:'./ticket-report.html',
    styleUrl:'./ticket-report.scss'
})
export class ReportComponent {

    constructor(public ticketService: TicketService){}
    readonly passengerColors: Record<string, string> = {
    'Men': '#7aeaf1',
    'Women': '#ff69b4',  // Pink
    'Senior': '#ff9f43', // Orange
    'Pass': '#67ef9b'    // Green
  };

  onDeleteTicket(seatNo: number){
    this.ticketService.deleteTicketBySeat(seatNo);
  }

  deleteAll() {
    this.ticketService.deleteTickets();
  }

}