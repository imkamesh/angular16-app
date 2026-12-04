import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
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

  constructor(private modalService: NgbModal) {}

  /** Compares LevelOption items by serviceId for select matching. */
  compareLevelOptions = (a: LevelOption | null, b: LevelOption | null): boolean =>
    a?.serviceId === b?.serviceId;

  /** Updates selectedLevel and logs the selected level option on select change. */
  onLevelChange(selectedValue: LevelOption): void {
    this.selectedLevel = selectedValue;
    console.log('Selected level:', selectedValue);
  }

  /** Opens the Service/Level modal and updates selectedLevel on Continue. */
  onOpenPopup(): void {
    const modalRef = this.modalService.open(ServiceLevelDialogComponent, {
      centered: true
    });

    modalRef.result.then(
      (result?: LevelOption) => {
        if (result) {
          this.selectedLevel = result;
        }
      },
      () => {
        // Modal dismissed via Cancel, backdrop click, or Escape.
      }
    );
  }
}
