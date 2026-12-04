import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal, NgbTypeahead } from '@ng-bootstrap/ng-bootstrap';
import {
  Observable,
  OperatorFunction,
  Subject,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  merge
} from 'rxjs';
import { LEVEL_OPTIONS, LevelOption } from '../authentication.constants';

@Component({
  selector: 'app-service-level-dialog',
  templateUrl: './service-level-dialog.component.html',
  styleUrls: ['./service-level-dialog.component.css']
})
export class ServiceLevelDialogComponent {
  @ViewChild('serviceTypeaheadInstance', { static: true })
  serviceTypeaheadInstance!: NgbTypeahead;

  readonly levelOptions: LevelOption[] = LEVEL_OPTIONS;
  selectedLevelOption: LevelOption | null = null;
  errorMessage = '';

  readonly focus$ = new Subject<string>();
  readonly click$ = new Subject<string>();

  readonly serviceForm: FormGroup = this.fb.group({
    service: [null, Validators.required],
    level: [{ value: '', disabled: true }]
  });

  constructor(
    private fb: FormBuilder,
    public activeModal: NgbActiveModal
  ) {}

  /** Filters LEVEL_OPTIONS by serviceDescription as the user types or focuses/clicks. */
  searchService: OperatorFunction<string, readonly LevelOption[]> = (
    text$: Observable<string>
  ) => {
    const debouncedText$ = text$.pipe(
      debounceTime(150),
      distinctUntilChanged()
    );
    const clicksWithClosedPopup$ = this.click$.pipe(
      filter(() => !this.serviceTypeaheadInstance?.isPopupOpen())
    );

    return merge(debouncedText$, this.focus$, clicksWithClosedPopup$).pipe(
      map((term) => {
        const query = term.trim().toLowerCase();
        return query === ''
          ? this.levelOptions
          : this.levelOptions.filter((option) =>
              option.serviceDescription.toLowerCase().includes(query)
            );
      })
    );
  };

  /** Formats a LevelOption for the typeahead suggestion list and input field. */
  formatServiceOption = (option: LevelOption | string | null): string => {
    if (!option) {
      return '';
    }
    return typeof option === 'string' ? option : option.serviceDescription;
  };

  /** Updates selectedLevelOption and the disabled Level textbox when an item is selected. */
  onServiceSelect(selectedOption: LevelOption): void {
    this.selectedLevelOption = selectedOption;
    this.serviceForm.get('level')?.setValue(selectedOption.serviceId);
    this.errorMessage = '';
  }

  /** Clears selectedLevelOption and Level textbox when the user edits the input text. */
  onServiceInput(): void {
    const currentValue = this.serviceForm.get('service')?.value;
    if (
      !currentValue ||
      typeof currentValue === 'string' ||
      currentValue.serviceDescription !== this.selectedLevelOption?.serviceDescription
    ) {
      this.selectedLevelOption = null;
      this.serviceForm.get('level')?.setValue('');
    }
    this.errorMessage = '';
  }

  /** Returns true when the given control is invalid and has been touched. */
  isFieldInvalid(controlName: 'service'): boolean {
    const control = this.serviceForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  /** Validates Service selection and closes the modal with the matched LevelOption. */
  onContinue(): void {
    if (this.serviceForm.get('service')?.invalid || !this.selectedLevelOption) {
      this.serviceForm.markAllAsTouched();
      this.errorMessage = 'Please select a Service.';
      return;
    }

    this.activeModal.close(this.selectedLevelOption);
  }

  /** Dismisses the modal without applying changes. */
  onCancel(): void {
    this.activeModal.dismiss('cancel');
  }
}
