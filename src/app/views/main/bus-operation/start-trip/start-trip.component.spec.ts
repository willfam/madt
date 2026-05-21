import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StartTripComponent } from './start-trip.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter, Router } from '@angular/router';
import { MqttService } from '@services/mqtt.service';

describe('StartTripComponent', () => {
    let component: StartTripComponent;
    let fixture: ComponentFixture<StartTripComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), StartTripComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(StartTripComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize component without errors', () => {
        expect(() => {
            if ((component as any).ngOnInit) {
                (component as any).ngOnInit();
            }
        }).not.toThrow();
    });

    it('should test fetchBusStopList', () => {
        const mqttService = TestBed.inject(MqttService);
        const spy = spyOn(mqttService, 'publishWithMessageFormat');
        component.topics = { mainTab: { get: 'test' } };
        component.startTripData = { fare: { serviceNumber: 123, variantName: 'A' } };
        component.fetchBusStopList();
        expect(spy).toHaveBeenCalled();
    });

    it('should test fetchServiceList', () => {
        const mqttService = TestBed.inject(MqttService);
        const spy = spyOn(mqttService, 'publishWithMessageFormat');
        component.topics = { mainTab: { get: 'test' } };
        component.fetchServiceList();
        expect(spy).toHaveBeenCalled();
    });

    it('should test navigateToStep', () => {
        component.navigateToStep(2);
        expect(component.step).toBe(2);
        expect(component.manualServiceIdError).toBeFalse();
        expect(component.inputValue).toBe('');
    });

    it('should navigate and publish on backToBusOperation', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        const router = TestBed.inject(Router);
        spyOn(mqttService, 'publishWithMessageFormat');
        const navigateSpy = spyOn(router, 'navigate');

        component.topics = { mainTab: { get: 'test' } };
        component.backToBusOperation();

        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
        expect(navigateSpy).toHaveBeenCalledWith(['main/bus-operation']);
    });

    it('should navigate and publish on backToStartTripIssue', () => {
        const router = TestBed.inject(Router);
        const mqttService = TestBed.inject(MqttService);
        const navigateSpy = spyOn(router, 'navigate');
        const publishSpy = spyOn(mqttService, 'publishWithMessageFormat');

        component.topics = { mainTab: { get: 'test' } };
        component.backToStartTripIssue();

        expect(navigateSpy).toHaveBeenCalled();
        expect(publishSpy).toHaveBeenCalled();
    });

    it('should test backToPreviousScreen', () => {
        component.step = 2;
        component.backToPreviousScreen();
        expect(component.step).toBe(1);
    });
});
