import { Component, signal } from "@angular/core";
import { TicketService } from "../service/ticket.service";
import { Router  } from "@angular/router";
import { FormsModule, NgForm } from "@angular/forms";

@Component({
    selector:'app-ticket-booking',
    standalone: true,
    imports:[FormsModule],
    templateUrl: './ticket-booking.html',
    styleUrl: './ticket-booking.scss'
})
export class TicketBookingComponent {

    onboarding = '';
    deboarding = '';
    passengerType = '';
    ticketCount = '';
    ticketNumber = 0;
    standCount = 0;

    selectedSeat = signal<number | null>(null);

    seats = signal<number[]>([]);
    successToast: boolean = false;
    failToast: boolean = false;

    stations = [
    'KADUR', 'BAGURALLIGT', 'BIRUR', 'HULLIHALLIGT', 'BK HOSUR',
    'GUDDA', 'BISLERE', 'AREHALLI', 'ADIGERE/GT', 'URKNHALLIG',
    'CHBALLEKERE', 'DONEKORNHAL', 'DKORNLIGT', 'JAMMAPURAGT', 'CHOLIRTYUR'
    ]

    passengerTypes =  ['Men','Women','Senior','Pass','Stand'];

    seatNumbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,
        26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50
    ]


    constructor(private ticketService: TicketService,
        private router: Router
    ){}

    selectSeat(seat: number) {
        this.selectedSeat.set(seat);
    }

    submit(form: NgForm) {
        console.log(form);
        if (form.invalid || this.onboarding === this.deboarding) {
            this.failToast = true;
        setTimeout(() => {
            this.failToast = false;
        }, 2500);
            return;
        }
        const ticket = {
            seatNo: this.selectedSeat()!,
            onboarding: this.onboarding,
            deboarding: this.deboarding,
            passengerType: this.passengerType,
            generatedTime: new Date().toLocaleString(),
            ticketNumber: this.ticketNumber,
            seats: this.seats(),
            standCount: this.standCount

        };

        this.ticketService.saveTicket(ticket);
        this.successToast = true;
  
        setTimeout(() => {
            this.successToast = false;
        }, 2500);
        this.clear(form);
    }

    clear(form: NgForm) {
        form.resetForm({
            onboarding: '',
            deboarding: '',
            passengerType: '',
            ticketNumber: null
        });
        this.onboarding = '';
        this.deboarding = '';
        this.passengerType = '';
        this.ticketCount = '';
        this.selectedSeat.set(null);
        this.ticketNumber = 0;
        this.standCount = 0;
        this.seats.set([]);
    }

    goToReport() {
        this.router.navigate(['/report']);
    }

    getSeatColor() {
        switch (this.passengerType) {
            case 'Men':
                return 'green';
            case 'Women':
                return 'pink';
            case 'Senior':
                return 'yellow'
            case 'Pass':
                return 'lightblue';
            default:
                return '';
        }
    }

    isSeatBooked(seat: number): boolean {
        return this.ticketService.tickets().some(x=>x.seatNo === seat)
    }

    toggleSeat(seat: number) {
    const currentSeats = this.seats();
    
    if (currentSeats.includes(seat)) {
      this.seats.set(currentSeats.filter(s => s !== seat));
    } else {
      this.seats.set([...currentSeats, seat]);
    }
  }

  isSeatSelected(seat: number): boolean{
    return this.ticketService.tickets().some(ticket=> ticket.seats.some(s=>s===seat));
  }

increaseStandCount(): void {
    if (this.standCount < 30) {
      this.standCount++;
    }
}

decreaseStandCount(): void {
    if (this.standCount > 0) {
      this.standCount--;
    }
}

}