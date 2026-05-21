import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BusIdComponent } from './bus-id.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';

describe('BusIdComponent', () => {
    let component: BusIdComponent;
    let fixture: ComponentFixture<BusIdComponent>;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), BusIdComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(BusIdComponent);
        component = fixture.componentInstance;
        router = TestBed.inject(Router);
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize step to 1', () => {
        expect(component.step).toBe(1);
    });

    it('should initialize busIdPrefix to empty string', () => {
        expect(component.busIdPrefix).toBe('');
    });

    it('should initialize busIdNumber to empty string', () => {
        expect(component.busIdNumber).toBe('');
    });

    it('should initialize hasBusIdNumberError to false', () => {
        expect(component.hasBusIdNumberError).toBeFalse();
    });

    it('handleBusIdBack should reset busIdPrefix, busIdNumber, hasBusIdNumberError and step', () => {
        component.busIdPrefix = 'SBS';
        component.busIdNumber = '1234';
        component.hasBusIdNumberError = true;
        component.step = 2;
        component.handleBusIdBack();
        expect(component.busIdPrefix).toBe('');
        expect(component.busIdNumber).toBe('');
        expect(component.hasBusIdNumberError).toBeFalse();
        expect(component.step).toBe(1);
    });

    it('handleChangeStep should update step', () => {
        component.handleChangeStep(3);
        expect(component.step).toBe(3);
    });

    it('handleSubmitBusId should set hasBusIdNumberError if busIdPrefix is empty', () => {
        component.busIdPrefix = '';
        component.handleSubmitBusId();
        expect(component.hasBusIdNumberError).toBeFalse();
    });

    it('backToFareConsole should navigate to /maintenance/fare/fare-console', () => {
        const navigateSpy = spyOn(router, 'navigate');
        component.backToFareConsole();
        expect(navigateSpy).toHaveBeenCalledWith(['/maintenance/fare/fare-console']);
    });
});
