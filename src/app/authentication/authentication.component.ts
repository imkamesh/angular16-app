import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LEVEL_OPTIONS, LevelOption } from './authentication.constants';
import { ServiceLevelDialogComponent } from './service-level-dialog/service-level-dialog.component';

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

  readonly levelOptions: LevelOption[] = LEVEL_OPTIONS;
  selectedLevel: LevelOption = this.levelOptions[0];
  levelObtained = 'NO';
  levelPercentage = '0.00%';

  constructor(private dialog: MatDialog) {}

  /** Compares LevelOption items by serviceId for mat-select matching. */
  compareLevelOptions = (a: LevelOption | null, b: LevelOption | null): boolean =>
    a?.serviceId === b?.serviceId;

  /** Logs the selected level option on dropdown change. */
  onLevelChange(selectedValue: LevelOption): void {
    console.log('Selected level:', selectedValue);
  }

  /** Opens the Service/Level selection dialog and updates selectedLevel on Continue. */
  onOpenPopup(): void {
    const dialogRef = this.dialog.open(ServiceLevelDialogComponent, {
      width: '480px'
    });

    dialogRef.afterClosed().subscribe((result?: LevelOption) => {
      if (result) {
        this.selectedLevel = result;
      }
    });
  }
}
