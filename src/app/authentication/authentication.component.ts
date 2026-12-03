import { Component } from '@angular/core';

@Component({
  selector: 'app-authentication',
  templateUrl: './authentication.component.html',
  styleUrls: ['./authentication.component.css']
})
export class AuthenticationComponent {
  readonly infoFields = [
    { label: 'ID', value: '123456789' },
    { label: 'Name', value: 'Ramesh Subramaniam' },
    { label: 'City', value: 'Chennai' },
    { label: 'Phone', value: '123456789' }
  ];

  readonly levelOptions: string[] = ['LEVEL 0', 'LEVEL 1', 'LEVEL 2'];
  selectedLevel = 'LEVEL 0';
  levelObtained = 'NO';
  levelPercentage = '0.00%';

  /** Placeholder click handler for the level details popup button. */
  onOpenPopup(): void {
    // Popup implementation intentionally omitted for now.
  }
}
