import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalibrateBLSCalibrationComponent } from './calibrate-bls-calibration.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { MqttService } from '@services/mqtt.service';

describe('CalibrateBLSCalibrationComponent', () => {
    let component: CalibrateBLSCalibrationComponent;
    let fixture: ComponentFixture<CalibrateBLSCalibrationComponent>;
    let router: Router;
    let mqttService: MqttService;
    let store: MockStore;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), CalibrateBLSCalibrationComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(CalibrateBLSCalibrationComponent);
        component = fixture.componentInstance;
        router = TestBed.inject(Router);
        mqttService = TestBed.inject(MqttService);
        store = TestBed.inject(MockStore);
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize blsCalibration to empty object', () => {
        expect(component.blsCalibration).toEqual({});
    });

    it('should initialize inputValue to empty string', () => {
        expect(component.inputValue).toBe('');
    });

    it('handleStart should call mqttService.publishWithMessageFormat', () => {
        const publishSpy = spyOn(mqttService, 'publishWithMessageFormat');
        (component as any).topics = { maintenance: { get: 'maintenance/get' } };
        component.handleStart();
        expect(publishSpy).toHaveBeenCalled();
    });

    it('handleStop should call mqttService.publishWithMessageFormat and dispatch to store', () => {
        const publishSpy = spyOn(mqttService, 'publishWithMessageFormat');
        const dispatchSpy = spyOn(store, 'dispatch');
        (component as any).topics = { maintenance: { get: 'maintenance/get' } };
        component.handleStop();
        expect(publishSpy).toHaveBeenCalled();
        expect(dispatchSpy).toHaveBeenCalled();
    });

    it('handleCloseResult should clear inputValue', () => {
        component.inputValue = 'some-value';
        spyOn(router, 'navigate');
        component.handleCloseResult();
        expect(component.inputValue).toBe('');
    });

    it('handleCancelDistance should dispatch store action', () => {
        const dispatchSpy = spyOn(store, 'dispatch');
        component.handleCancelDistance();
        expect(dispatchSpy).toHaveBeenCalled();
    });
});
