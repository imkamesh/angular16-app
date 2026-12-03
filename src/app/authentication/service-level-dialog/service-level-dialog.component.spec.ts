import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { MaterialModule } from '../../material.module';
import { ServiceLevelDialogComponent } from './service-level-dialog.component';

describe('ServiceLevelDialogComponent', () => {
  let component: ServiceLevelDialogComponent;
  let fixture: ComponentFixture<ServiceLevelDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceLevelDialogComponent],
      imports: [NoopAnimationsModule, ReactiveFormsModule, MaterialModule],
      providers: [{ provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } }]
    });
    fixture = TestBed.createComponent(ServiceLevelDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show error message when Continue is clicked without selections', () => {
    component.onContinue();
    expect(component.errorMessage).toBe('Please select Service and Level.');
  });

  it('should populate filteredLevels from selected Service and close with LevelOption', () => {
    const dialogRef = TestBed.inject(MatDialogRef);
    component.serviceForm.get('service')?.setValue('Service Description Level 1');
    component.onServiceChange('Service Description Level 1');
    expect(component.filteredLevels.length).toBe(1);
    expect(component.filteredLevels[0].serviceId).toBe('L1');

    component.serviceForm.get('level')?.setValue(component.filteredLevels[0]);
    component.onContinue();
    expect(component.errorMessage).toBe('');
    expect(dialogRef.close).toHaveBeenCalledWith(component.filteredLevels[0]);
  });
});
