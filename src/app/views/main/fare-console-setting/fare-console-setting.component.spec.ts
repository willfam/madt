import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FareConsoleSettingComponent } from './fare-console-setting.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { Store } from '@ngrx/store';
import { MqttService } from '@services/mqtt.service';

import { CommonModule, DatePipe } from '@angular/common';

describe('FareConsoleSettingComponent', () => {
    let component: FareConsoleSettingComponent;
    let fixture: ComponentFixture<FareConsoleSettingComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), CommonModule, FareConsoleSettingComponent],
            providers: [
                provideHttpClient(),
                provideMockStore({ initialState: mockInitialState }),
                provideRouter([]),
                DatePipe,
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();
        fixture = TestBed.createComponent(FareConsoleSettingComponent);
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

    it('should handle change setting', () => {
        const spy = spyOn(component, 'selectChangeDeckType');
        component.handleChangeSetting('deckType');
        expect(component.settingType).toBe('deckType');
        expect(spy).toHaveBeenCalled();
    });

    it('should change deck type', () => {
        component.handleChangeDeckType(2);
        expect(component.selectedDeckTypeId).toBe(2);
    });

    it('should handle confirm deck type', () => {
        const store = TestBed.inject(Store);
        const mqttService = TestBed.inject(MqttService) as any;
        spyOn(mqttService, 'publishWithMessageFormat');
        const storeSpy = spyOn(store, 'dispatch');
        component.topics = { mainTab: { get: 'test' } };
        component.fareConsoleSetting = { deckTypeList: [{ id: 1, label: 'test' }] } as any;
        component.selectedDeckTypeId = 1;

        component.handleConfirmDeckType(true);
        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
        expect(storeSpy).toHaveBeenCalled();
        expect(component.settingType).toBe('');
    });

    it('should handle change bls status', () => {
        component.handleChangeBlsStatus(1);
        expect(component.selectedBlsStatus).toBe(1);
        expect(component.blsStep).toBe(2);
    });

    it('should handle confirm bls status', () => {
        const store = TestBed.inject(Store);
        const mqttService = TestBed.inject(MqttService) as any;
        spyOn(mqttService, 'publishWithMessageFormat');
        const storeSpy = spyOn(store, 'dispatch');
        component.topics = { mainTab: { get: 'test' } };

        component.handleConfirmBlsStatus(true);
        expect(mqttService.publishWithMessageFormat).toHaveBeenCalled();
        expect(storeSpy).toHaveBeenCalled();
        expect(component.settingType).toBe('');
        expect(component.blsStep).toBe(1);
    });
});
