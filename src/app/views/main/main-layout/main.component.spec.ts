import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainComponent } from './main.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

describe('MainComponent', () => {
    let component: MainComponent;
    let fixture: ComponentFixture<MainComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), MainComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(MainComponent);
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

    it('should determine screens before logged on', () => {
        component.currentRoute = '/main';
        expect(component.screensBeforeLoggedOn()).toBeTrue();

        component.currentRoute = '/main/login';
        expect(component.screensBeforeLoggedOn()).toBeTrue();

        component.currentRoute = '/some-other-route';
        expect(component.screensBeforeLoggedOn()).toBeFalse();
    });

    it('should determine on trip layout', () => {
        component.currentRoute = '/main';
        expect(component.isOnTripLayout()).toBeFalse();

        component.currentRoute = '/main/bus-operation/external-devices';
        expect(component.isOnTripLayout()).toBeFalse();

        component.currentRoute = '/some-other-route';
        expect(component.isOnTripLayout()).toBeTrue();
    });
});
