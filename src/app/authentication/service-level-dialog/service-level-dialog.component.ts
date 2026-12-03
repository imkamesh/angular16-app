import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { LEVEL_OPTIONS, LevelOption } from '../authentication.constants';

@Component({
  selector: 'app-service-level-dialog',
  templateUrl: './service-level-dialog.component.html',
  styleUrls: ['./service-level-dialog.component.css']
})
export class ServiceLevelDialogComponent {
  readonly levelOptions: LevelOption[] = LEVEL_OPTIONS;
  filteredLevels: LevelOption[] = [];
  errorMessage = '';

  readonly serviceForm: FormGroup = this.fb.group({
    service: [null, Validators.required],
    level: [null, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ServiceLevelDialogComponent>
  ) {}

  /** Updates available Level options when Service selection changes. */
  onServiceChange(selectedDescription: string): void {
    this.filteredLevels = this.levelOptions.filter(
      (option) => option.serviceDescription === selectedDescription
    );
    this.serviceForm.get('level')?.reset(null);
    this.errorMessage = '';
  }

  /** Clears the action-bar error message when Level changes. */
  onLevelChange(): void {
    this.errorMessage = '';
  }

  /** Validates selections and closes with the selected LevelOption when valid. */
  onContinue(): void {
    if (this.serviceForm.invalid) {
      this.serviceForm.markAllAsTouched();
      const hasService = !!this.serviceForm.get('service')?.value;
      const hasLevel = !!this.serviceForm.get('level')?.value;

      if (!hasService && !hasLevel) {
        this.errorMessage = 'Please select Service and Level.';
      } else if (!hasService) {
        this.errorMessage = 'Please select a Service.';
      } else {
        this.errorMessage = 'Please select a Level.';
      }
      return;
    }

    const selectedLevel = this.serviceForm.get('level')?.value as LevelOption;
    this.dialogRef.close(selectedLevel);
  }

  /** Closes the dialog without applying changes. */
  onCancel(): void {
    this.dialogRef.close();
  }
}
