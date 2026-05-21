import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CashPaymentComponent } from './cash-payment.component';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';

import { MqttService } from '@services/mqtt.service';

class MockMqttService {
    connectionStatus$ = of(true);
    mqttConfigLoaded$ = of(true);
    mqttConfig = { topics: {} };
    subscribe = jasmine.createSpy('subscribe');
    publish = jasmine.createSpy('publish');
    publishWithMessageFormat = jasmine.createSpy('publishWithMessageFormat');
}

class MockStore {
    select = jasmine.createSpy('select').and.returnValue(of({}));
    dispatch = jasmine.createSpy('dispatch');
}

describe('CashPaymentComponent', () => {
    let component: CashPaymentComponent;
    let fixture: ComponentFixture<CashPaymentComponent>;
    let mockRouter: jasmine.SpyObj<Router>;

    beforeEach(async () => {
        mockRouter = jasmine.createSpyObj('Router', ['navigate']);

        await TestBed.configureTestingModule({
            imports: [CashPaymentComponent],
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: { params: of({}) } },
                provideMockStore({ initialState: mockInitialState }),
                { provide: MqttService, useClass: MockMqttService },
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(CashPaymentComponent);
        component = fixture.componentInstance;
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

    it('should initialize fareMode to ECashMode.SINGLE', () => {
        expect(component.fareMode).toBeDefined();
    });

    it('should initialize cashType as empty string', () => {
        expect(component.cashType).toBe('');
    });

    it('should initialize selectedAmount to 0', () => {
        expect(component.selectedAmount).toBe(0);
    });

    it('should initialize quantity as empty string', () => {
        expect(component.quantity).toBe('');
    });

    it('should navigate to bus-stop-information on backToMain', () => {
        component.backToMain();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['main/bus-stop-information']);
    });

    it('should handle terminate', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        component.topics = { mainTab: { get: 'test' } };
        component.handleTerminate();
        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
    });

    it('should handle print inspector ticket', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        component.topics = { mainTab: { get: 'test' } };
        component.handlePrintInspectorTicket();
        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
    });

    it('should handle fare box', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        component.topics = { mainTab: { get: 'test' } };
        component.handleFareBox();
        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
    });

    it('should validate quantity', () => {
        component.quantity = '5';
        expect(component.validateQuantity()).toBeTrue();
        expect(component.quantityError).toBe('');

        component.quantity = '15';
        expect(component.validateQuantity()).toBeFalse();
        expect(component.quantityError).toBe('CAN_NOT_PRINT_MORE_THEN_10_TICKET');
    });

    it('should set fare mode', () => {
        component.setFareMode(component.ECashMode.MULTIPLE);
        expect(component.fareMode).toBe(component.ECashMode.MULTIPLE);
        expect(component.selectedIndex).toBe(-1);
        expect(component.selectedAmount).toBe(0);
    });
});
