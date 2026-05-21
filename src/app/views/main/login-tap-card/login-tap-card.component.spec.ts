import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginTapCardComponent } from './login-tap-card.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { MqttService } from '@services/mqtt.service';
import { LocalStorageService } from '@services/local-storage.service';
import { of } from 'rxjs';

describe('LoginTapCardComponent', () => {
    let component: LoginTapCardComponent;
    let fixture: ComponentFixture<LoginTapCardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), LoginTapCardComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(LoginTapCardComponent);
        component = fixture.componentInstance;

        const localStorageService = TestBed.inject(LocalStorageService);
        spyOn(localStorageService, 'watch').and.returnValue(of(null));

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

    it('should handle change language', () => {
        const mqttService = TestBed.inject(MqttService) as any;
        spyOn(mqttService, 'publishWithMessageFormat');
        const localStorageService = TestBed.inject(LocalStorageService) as any;
        component.topics = { mainTab: { get: 'test' }, tcToAllTabs: 'test2' };

        spyOn(localStorageService, 'setItem');

        component.handleChangeLanguage('CH');
        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
        expect(localStorageService.setItem).toHaveBeenCalled();
    });
});
