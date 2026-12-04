import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { of } from 'rxjs';
import { LEVEL_OPTIONS } from '../authentication.constants';

import { ServiceLevelDialogComponent } from './service-level-dialog.component';

describe('ServiceLevelDialogComponent', () => {
  let component: ServiceLevelDialogComponent;
  let fixture: ComponentFixture<ServiceLevelDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceLevelDialogComponent],
      imports: [ReactiveFormsModule, NgbModule],
      providers: [
        {
          provide: NgbActiveModal,
          useValue: {
            close: jasmine.createSpy('close'),
            dismiss: jasmine.createSpy('dismiss')
          }
        }
      ]
    });
    fixture = TestBed.createComponent(ServiceLevelDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show error message when Continue is clicked without selecting a Service', () => {
    component.onContinue();
    expect(component.errorMessage).toBe('Please select a Service.');
  });

  it('should filter LevelOption items when typing in typeahead', (done) => {
    component.searchService(of('Level 1')).subscribe((results) => {
      expect(results.length).toBe(1);
      expect(results[0].serviceId).toBe('L1');
      done();
    });
  });

  it('should populate disabled Level textbox when a Service is selected and close on Continue', () => {
    const activeModal = TestBed.inject(NgbActiveModal);
    const levelControl = component.serviceForm.get('level');
    expect(levelControl?.disabled).toBeTrue();

    const option = LEVEL_OPTIONS[1];
    component.serviceForm.get('service')?.setValue(option);
    component.onServiceSelect(option);
    expect(levelControl?.value).toBe('L1');
    expect(component.selectedLevelOption).toBe(option);

    component.onContinue();
    expect(component.errorMessage).toBe('');
    expect(activeModal.close).toHaveBeenCalledWith(option);
  });

  it('should dismiss modal when Cancel is clicked', () => {
    const activeModal = TestBed.inject(NgbActiveModal);
    component.onCancel();
    expect(activeModal.dismiss).toHaveBeenCalledWith('cancel');
  });
});
