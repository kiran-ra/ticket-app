# Ticket

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.26.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.



<h2>Ticket Booking</h2>

<!-- Wrapped in a form to utilize template-driven validation submit states -->
<form #bookingForm="ngForm" (ngSubmit)="submit(bookingForm)">
  
  <!-- Cross-field Validation Error -->
  @if (onboarding && deboarding && onboarding === deboarding) {
    <div style="color: #d71409; font-weight: bold; margin-bottom: 15px;">
      ✕ Onboarding and Deboarding stations cannot be the same.
    </div>
  }

  <!-- Onboarding -->
  <div>
    <label>Onboarding</label>
    <select name="onboarding" [(ngModel)]="onboarding" required #onboardRef="ngModel">
      <option value="">Select</option>
      @for(station of stations; track $index){
        <option [value]="station"> {{$index+1}} {{station}} </option>
      }
    </select>
    @if (onboardRef.invalid && (onboardRef.touched || bookingForm.submitted)) {
      <small style="color: #d71409; display: block;">Onboarding station is required.</small>
    }
  </div>
  <br>

  <!-- Deboarding -->
  <div>
    <label>Deboarding</label>
    <select name="deboarding" [(ngModel)]="deboarding" required #deboardRef="ngModel">
      <option value = "">Select</option>
      @for(station of stations; track $index){
        <option [value] = "station">{{$index+1}} {{station}}</option>
      }
    </select>
    @if (deboardRef.invalid && (deboardRef.touched || bookingForm.submitted)) {
      <small style="color: #d71409; display: block;">Deboarding station is required.</small>
    }
  </div>
  <br>

  <!-- Passenger Type -->
  <div>
    <label>Passenger Type</label>
    <select name="passengerType" [(ngModel)]="passengerType" required #passTypeRef="ngModel">
      <option value="">Select</option>
      @for(type of passengerTypes; track type){
        <option [value] = "type">{{type}}</option>
      }
    </select>
    @if (passTypeRef.invalid && (passTypeRef.touched || bookingForm.submitted)) {
      <small style="color: #d71409; display: block;">Passenger type is required.</small>
    }
  </div>
  <br>

  <!-- Stand Count (Marked type="button" to prevent accidental submits) -->
  <div>
    <button type="button" id="stand" (click)="decreaseStandCount()">-</button>
    <span style="font-size: larger; margin: 0 10px;">Stand {{standCount}}</span>
    <button type="button" id="stand" (click)="increaseStandCount()">+</button>
  </div>
  <br>

  <!-- Ticket Number -->
  <div>
    <label>Ticket Number</label>
    <input type="number" name="ticketNumber" [(ngModel)]="ticketNumber" required min="1" #ticketRef="ngModel"/>
    @if (ticketRef.invalid && (ticketRef.touched || bookingForm.submitted)) {
      <small style="color: #d71409; display: block;">Enter a valid ticket number (minimum 1).</small>
    }
  </div>
  <br>
  <hr>

  <!-- Seat Container -->
  <div class="seat-container">
    @for(seat of seatNumbers; track seat){
      <label style="margin-right: 10px; display: inline-block;">
        <input type="checkbox" [checked]="isSeatSelected(seat)" (change)="toggleSeat(seat)" [disabled]="isSeatSelected(seat)" /> 
        {{ seat }}
      </label>
    }
  </div>
  <br>

  <!-- Action Buttons -->
  <button type="submit" style="background-color: #0d8d3e; color: white; font-size: 16px; margin-right: 5px;">Save</button>
  <button type="button" style="background-color: #d71409; color: white; font-size: 16px; margin-right: 5px;" (click)="clear(bookingForm)">Clear</button>
  <button type="button" style="background-color: #4e05d6; color: white; font-size: 16px;" (click)="goToReport()">Report</button>
</form>



import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-ticket-booking',
  templateUrl: './ticket-booking.component.html',
  styleUrls: ['./ticket-booking.component.css']
})
export class TicketBookingComponent {
  // Form Properties (bound via ngModel)
  onboarding: string = '';
  deboarding: string = '';
  passengerType: string = '';
  ticketNumber: number | null = null;
  standCount: number = 0;

  // Mock Arrays
  stations: string[] = ['Station 1', 'Station 2', 'Station 3', 'Station 4'];
  passengerTypes: string[] = ['Adult', 'Child', 'Senior Citizen'];
  seatNumbers: string[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  selectedSeats: string[] = [];

  // Stand Passenger Logic
  increaseStandCount(): void {
    this.standCount++;
  }

  decreaseStandCount(): void {
    if (this.standCount > 0) {
      this.standCount--;
    }
  }

  // Seat Selection Logic
  isSeatSelected(seat: string): boolean {
    return this.selectedSeats.includes(seat);
  }

  toggleSeat(seat: string): void {
    if (this.isSeatSelected(seat)) {
      this.selectedSeats = this.selectedSeats.filter(s => s !== seat);
    } else {
      this.selectedSeats.push(seat);
    }
  }

  // Submit Handler with Template form reference validation
  submit(form: NgForm): void {
    // 1. Check template validation criteria (required, min attributes)
    if (form.invalid) {
      alert('Please fill out all required fields.');
      return;
    }

    // 2. Check logical business rule: Stations cannot match
    if (this.onboarding === this.deboarding) {
      alert('Onboarding and Deboarding locations cannot be identical.');
      return;
    }

    // 3. Custom allocation validation
    if (this.selectedSeats.length === 0 && this.standCount === 0) {
      alert('Please allocate at least one seat or one stand passenger position.');
      return;
    }

    // Success logic
    console.log('Form Data:', form.value);
    console.log('Selected Seats Grid:', this.selectedSeats);
    alert('Booking saved successfully!');
  }

  // Clear Form Reset Handler
  clear(form: NgForm): void {
    form.resetForm({
      onboarding: '',
      deboarding: '',
      passengerType: '',
      ticketNumber: null
    });
    this.standCount = 0;
    this.selectedSeats = [];
  }

  goToReport(): void {
    // Route navigation context here
  }
}
