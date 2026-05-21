import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginManualComponent } from './login-manual.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { Store } from '@ngrx/store';
import { ResponseStatus, MsgID } from '@models';
import { MqttService } from '@services/mqtt.service';

describe('LoginManualComponent', () => {
    let component: LoginManualComponent;
    let fixture: ComponentFixture<LoginManualComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), LoginManualComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(LoginManualComponent);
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

    it('should navigate back to login', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        const publishSpy = spyOn(mqttService, 'publishWithMessageFormat');
        component.topics = { mainTab: { get: 'test-topic' } };
        component.backToLogin();
        expect(publishSpy).toHaveBeenCalled();
    });

    it('should go back to enter PIN', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        const publishSpy = spyOn(mqttService, 'publishWithMessageFormat');
        component.topics = { mainTab: { get: 'test-topic' } };
        component.backToEnterPIN();
        expect(publishSpy).toHaveBeenCalled();
    });

    it('should go back to enter staff ID', () => {
        const store = TestBed.inject(Store);
        const dispatchSpy = spyOn(store, 'dispatch');

        component.backToEnterStaffId();
        expect(dispatchSpy).toHaveBeenCalled();
    });
});
